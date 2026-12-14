import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, ArrowUp } from 'lucide-react';
import { PROFILE, t } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';

export function ContactFooter() {
  const { locale } = useLanguage();
  const vi = locale === 'vi';
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    clearTimeout(timer.current);
    try { await navigator.clipboard.writeText(PROFILE.email); setStatus('copied'); }
    catch { setStatus('failed'); }
    timer.current = setTimeout(() => setStatus('idle'), 4000);
  };
  return <footer id="contact" className="contact section"><div className="wrap">
    <p className="eyebrow" data-reveal>03 / {vi ? 'LIÊN HỆ' : 'LET’S TALK'}</p>
    <div className="contact-main" data-reveal><h2>{vi ? <>Cùng xây dựng<br /><em>dự án tiếp theo.</em></> : <>Let’s build<br /><em>what’s next.</em></>}</h2>
      <div className="contact-copy"><p>{vi ? 'Mình đang tìm cơ hội Thực tập / Fresher Full-stack. Nếu đội ngũ của bạn cần một người thích xây dựng sản phẩm từ đầu đến cuối, hãy liên hệ mình.' : 'I’m looking for Full-stack Intern / Fresher opportunities. If your team needs someone who enjoys building across the stack, I’d like to hear from you.'}</p>
        <div className="actions"><a className="button button-primary" href={`mailto:${PROFILE.email}`}><Mail aria-hidden="true" size={17} />{vi ? 'Gửi email' : 'Send an email'}</a>
          <button className="button button-secondary" type="button" onClick={copy}>{status === 'copied' ? <Check aria-hidden="true" size={17} /> : <Copy aria-hidden="true" size={17} />}{status === 'copied' ? (vi ? 'Đã sao chép' : 'Email copied') : (vi ? 'Sao chép email' : 'Copy email')}</button></div>
        <a className="email-address" href={`mailto:${PROFILE.email}`} translate="no">{PROFILE.email}</a>
        <p className="copy-status" role="status" aria-live="polite">{status === 'failed' ? (vi ? 'Chưa sao chép được. Bạn có thể chọn địa chỉ email hoặc dùng nút Gửi email.' : 'Copy unavailable. Select the email address or use Send an email.') : status === 'copied' ? (vi ? 'Địa chỉ email đã được sao chép.' : 'Email address copied to clipboard.') : ''}</p>
      </div>
    </div>
    <div className="footer-links" data-reveal><div>{PROFILE.socials.map((social) => <a className="text-link" href={social.href} key={social.label} target="_blank" rel="noreferrer" translate="no">{social.label}<ArrowUpRight aria-hidden="true" size={16} /><span className="sr-only">{vi ? ' (tab mới)' : ' (new tab)'}</span></a>)}</div><a className="text-link" href="#hero">{vi ? 'Về đầu trang' : 'Back to top'}<ArrowUp aria-hidden="true" size={16} /></a></div>
    <div className="footer-bottom mono"><p>© {new Date().getFullYear()} Thanh Kha</p><p>{t(PROFILE.location, locale)} <span aria-hidden="true">·</span> UTC+7</p><p>{vi ? 'Thiết kế & lập trình bởi Thanh Kha.' : 'Designed & built by Thanh Kha.'}</p></div>
  </div></footer>;
}
