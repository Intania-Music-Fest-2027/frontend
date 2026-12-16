const DEFAULT_MESSAGE = 'เข้าสู่ระบบไม่สำเร็จ กรุณาลองใหม่อีกครั้ง'

// Error codes the backend puts in /login?error=CODE after the Google callback.
const MESSAGES: Record<string, string> = {
  LOGIN_FAILED: DEFAULT_MESSAGE,
  STUDENT_ID_INVALID: 'อีเมลนี้ไม่มีรหัสนิสิตที่ถูกต้อง กรุณาใช้อีเมล @student.chula.ac.th ของตัวเอง',
  // A new user who is not in the open sign-up round. Early Bird is the only round so far (Figma F-02).
  REGISTRATION_CLOSED: 'ไม่อยู่ในสิทธิ์รอบ Early Bird',
  // Set by the frontend (/register), not the backend.
  SESSION_EXPIRED: 'หมดเวลาลงทะเบียน กรุณาเข้าสู่ระบบอีกครั้ง',
  ALREADY_SIGNED_UP: 'บัญชีนี้ลงทะเบียนแล้ว กรุณาเข้าสู่ระบบอีกครั้ง',
}

export function getLoginErrorMessage(code: string): string {
  return MESSAGES[code] ?? DEFAULT_MESSAGE
}
