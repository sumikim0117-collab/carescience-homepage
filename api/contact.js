// 문의 양식을 받아 Resend로 메일을 보내는 Vercel 서버 함수입니다.
// 필요한 환경변수(Vercel 설정에서 입력, 코드에 직접 적지 마세요):
//   RESEND_API_KEY  Resend에서 발급한 키 (필수)
//   CONTACT_TO      문의를 받을 메일 주소 (선택)
//   CONTACT_FROM    보내는 사람 (선택, Resend에서 도메인을 인증한 뒤 사용)

const FIELDS = [
  // [이름, 화면 이름, 최대 글자 수, 필수]
  ["org", "기관명", 100, true],
  ["name", "담당자 이름", 50, true],
  ["contact", "연락처", 100, true],
  ["message", "문의 내용", 2000, true],
  ["schedule", "희망 일정", 100, false],
  ["people", "예상 인원", 50, false],
];

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const reply = (status, error) => res.status(status).json(error ? { ok: false, error } : { ok: true });

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return reply(405, "method");
  }

  // 다른 사이트에서 보낸 요청은 받지 않음
  let sameSite = false;
  try { sameSite = new URL(req.headers.origin).host === req.headers.host; } catch {}
  if (!sameSite) return reply(403, "origin");

  let body;
  try { body = req.body; } catch {}
  if (!body || typeof body !== "object") return reply(400, "body");

  // 사람에게 보이지 않는 칸이 채워져 있으면 자동 등록 프로그램으로 보고 버림
  if (body.website) return reply(200);
  if (body.agree !== true) return reply(400, "agree");

  const values = {};
  for (const [key, , max, required] of FIELDS) {
    const value = typeof body[key] === "string" ? body[key].trim() : "";
    if ((required && !value) || value.length > max) return reply(400, key);
    values[key] = value;
  }

  const env = (name) => (process.env[name] || "").trim();
  const apiKey = env("RESEND_API_KEY");
  if (!apiKey) {
    console.error("RESEND_API_KEY 환경변수가 없습니다.");
    return reply(503, "config");
  }

  const mail = {
    from: env("CONTACT_FROM") || "CareScience <onboarding@resend.dev>",
    to: [env("CONTACT_TO") || "carescience0602@gmail.com"],
    subject: `[홈페이지 문의] ${values.org.replace(/\s+/g, " ")}`,
    text: FIELDS.filter(([key]) => values[key]).map(([key, label]) => `${label}: ${values[key]}`).join("\n"),
  };
  // 연락처가 메일 주소면 받은 메일에서 바로 답장할 수 있게 함
  if (/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(values.contact)) mail.reply_to = values.contact;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(mail),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) {
      // 문의 내용은 기록하지 않고 오류 종류만 남김
      const detail = await r.json().catch(() => ({}));
      console.error("Resend 오류", r.status, detail.name);
      // 원인 구분용 (주소와 키는 응답에 넣지 않음). testing: 가입 주소로만 발송 가능, domain: 보내는 도메인 미인증
      const reason = /testing emails/i.test(detail.message) ? "testing" : /domain/i.test(detail.message) ? "domain" : "other";
      const set = ["CONTACT_TO", "CONTACT_FROM"].filter(env).join("+") || "none";
      return reply(502, `send-${r.status}-${reason} set:${set}`);
    }
  } catch (e) {
    console.error("Resend 연결 실패", e.name);
    return reply(502, "send-network");
  }
  return reply(200);
};
