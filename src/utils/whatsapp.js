import { siteContent } from "../data/content";

/**
 * Builds a WhatsApp click-to-chat URL with all provided enquiry fields
 * encoded via encodeURIComponent.
 */
export function buildWhatsAppEnquiryUrl({
  studentName,
  parentName,
  phone,
  email,
  grade,
  board,
  programme,
  subjectOrCourse,
  course,
  message,
  src,
}) {
  const lines = [
    `*New Admission Enquiry — ${siteContent.brand.name}*`,
    src ? `• *Source:* ${src}` : null,
    studentName ? `• *Student Name:* ${studentName.trim()}` : null,
    parentName ? `• *Parent Name:* ${parentName.trim()}` : null,
    phone ? `• *Phone:* ${phone.trim()}` : null,
    email ? `• *Email:* ${email.trim()}` : null,
    grade ? `• *Grade:* ${grade}` : null,
    board ? `• *Board:* ${board}` : null,
    programme ? `• *Programme:* ${programme}` : null,
    subjectOrCourse ? `• *Subject / Course:* ${subjectOrCourse}` : null,
    course ? `• *Course:* ${course}` : null,
    message ? `• *Message:* ${message.trim()}` : null,
  ].filter(Boolean);

  return `https://wa.me/918610778845?text=${encodeURIComponent(lines.join("\n"))}`;
}
