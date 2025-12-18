import { Link } from "wouter";
import { MessageCircle, Twitter, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const links = {
    quick: [
      { href: "/", label: "الرئيسية", id: "home" },
      { href: "/trending", label: "الأكثر رواجاً", id: "trending" },
      { href: "/upload", label: "رفع سكريبت", id: "upload" },
    ],
    legal: [
      { href: "/terms", label: "شروط الاستخدام", id: "terms" },
      { href: "/privacy", label: "سياسة الخصوصية", id: "privacy" },
      { href: "/dmca", label: "DMCA", id: "dmca" },
    ],
    support: [
      { href: "/faq", label: "الأسئلة الشائعة", id: "faq" },
      { href: "/contact", label: "تواصل معنا", id: "contact" },
      { href: "/pricing", label: "الأسعار", id: "pricing" },
    ],
  };

  return (
    <footer className="border-t border-border bg-card/50" data-testid="footer">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <span className="text-lg font-bold text-primary-foreground">R</span>
              </div>
              <span className="text-xl font-bold text-gradient">آر سكريبتس</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              المنصة الأولى للعثور على سكريبتات روبلوكس المجانية لجميع الألعاب.
            </p>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" data-testid="button-social-discord">
                <MessageCircle className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="button-social-twitter">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="button-social-youtube">
                <Youtube className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">روابط سريعة</h4>
            <ul className="space-y-2">
              {links.quick.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <a 
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      data-testid={`link-footer-quick-${link.id}`}
                    >
                      {link.label}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">قانوني</h4>
            <ul className="space-y-2">
              {links.legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <a 
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      data-testid={`link-footer-legal-${link.id}`}
                    >
                      {link.label}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">الدعم</h4>
            <ul className="space-y-2">
              {links.support.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <a 
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      data-testid={`link-footer-support-${link.id}`}
                    >
                      {link.label}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p data-testid="text-copyright">© {currentYear} آر سكريبتس. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
