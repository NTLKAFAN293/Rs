import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Eye,
  Heart,
  Copy,
  Share2,
  Flag,
  Key,
  Smartphone,
  CheckCircle2,
  Crown,
  TrendingUp,
  ArrowRight,
  Code2,
  FileText,
  MessageSquare,
  BarChart3,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Script } from "@shared/schema";

function formatTimeAgo(date: Date | null): string {
  if (!date) return "منذ فترة";
  const now = new Date();
  const diffMs = now.getTime() - new Date(date).getTime();
  const diffDays = Math.floor(diffMs / 86400000);
  if (diffDays === 0) return "اليوم";
  if (diffDays === 1) return "أمس";
  if (diffDays < 7) return `منذ ${diffDays} أيام`;
  if (diffDays < 30) return `منذ ${Math.floor(diffDays / 7)} أسابيع`;
  return `منذ ${Math.floor(diffDays / 30)} أشهر`;
}

function formatViews(views: number | null): string {
  if (!views) return "0";
  if (views >= 1000000) return `${(views / 1000000).toFixed(2)}م`;
  if (views >= 1000) return `${(views / 1000).toFixed(2)}ك`;
  return views.toString();
}

export default function ScriptDetail() {
  const params = useParams();
  const { toast } = useToast();
  const scriptId = params.id;

  const { data: script, isLoading } = useQuery<Script>({
    queryKey: ["/api/scripts", scriptId],
    enabled: !!scriptId,
  });

  const handleCopyCode = () => {
    if (script?.code) {
      navigator.clipboard.writeText(script.code);
      toast({
        title: "تم النسخ",
        description: "تم نسخ الكود إلى الحافظة",
      });
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({
      title: "تم النسخ",
      description: "تم نسخ رابط السكريبت",
    });
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="animate-pulse">
              <div className="mb-6 h-8 w-64 rounded bg-muted" />
              <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <div className="aspect-video rounded-xl bg-muted" />
                </div>
                <div className="space-y-4">
                  <div className="h-40 rounded-xl bg-muted" />
                  <div className="h-24 rounded-xl bg-muted" />
                </div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!script) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">404</h1>
            <p className="text-muted-foreground mb-6">لم يتم العثور على السكريبت</p>
            <Link href="/">
              <Button>العودة للرئيسية</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center gap-2 text-sm text-muted-foreground" data-testid="breadcrumb">
            <Link href="/">
              <a className="hover:text-foreground transition-colors" data-testid="link-breadcrumb-home">الرئيسية</a>
            </Link>
            <ArrowRight className="h-4 w-4 rotate-180" />
            <span>{script.gameName}</span>
            <ArrowRight className="h-4 w-4 rotate-180" />
            <span className="text-foreground">{script.title}</span>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <div className="relative aspect-video overflow-hidden rounded-xl bg-muted">
                {script.thumbnail ? (
                  <img
                    src={script.thumbnail}
                    alt={script.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-muted to-muted/50">
                    <span className="text-6xl font-bold text-muted-foreground/30">RS</span>
                  </div>
                )}
                
                <div className="absolute right-4 top-4 flex flex-wrap gap-2">
                  {script.isNew && (
                    <Badge className="bg-blue-600">جديد</Badge>
                  )}
                  {script.isBumped && (
                    <Badge className="bg-orange-500">
                      <TrendingUp className="ml-1 h-3 w-3" />
                      مرفوع
                    </Badge>
                  )}
                  {script.rating && script.rating > 0 && (
                    <Badge className={script.rating >= 90 ? "bg-green-600" : script.rating >= 50 ? "bg-yellow-600" : "bg-red-600"}>
                      {script.rating}%
                    </Badge>
                  )}
                </div>

                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  {script.hasKeySystem && (
                    <Badge variant="secondary">
                      <Key className="ml-1 h-3 w-3" />
                      نظام مفتاح
                    </Badge>
                  )}
                  {script.isMobileFriendly && (
                    <Badge variant="secondary">
                      <Smartphone className="ml-1 h-3 w-3" />
                      موبايل
                    </Badge>
                  )}
                  {script.isPaid && (
                    <Badge className="bg-amber-600">
                      <Crown className="ml-1 h-3 w-3" />
                      مدفوع
                    </Badge>
                  )}
                </div>
              </div>

              <div>
                <h1 className="text-2xl font-bold mb-2">{script.title}</h1>
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    {formatViews(script.views)} مشاهدة
                  </span>
                  <span className="flex items-center gap-1">
                    <Heart className="h-4 w-4" />
                    {script.likes || 0} إعجاب
                  </span>
                  <span>{formatTimeAgo(script.createdAt)}</span>
                </div>
              </div>

              <Tabs defaultValue="code" className="w-full">
                <TabsList className="w-full justify-start bg-muted/50">
                  <TabsTrigger value="code" className="gap-2">
                    <Code2 className="h-4 w-4" />
                    الكود
                  </TabsTrigger>
                  <TabsTrigger value="description" className="gap-2">
                    <FileText className="h-4 w-4" />
                    الوصف
                  </TabsTrigger>
                  <TabsTrigger value="comments" className="gap-2">
                    <MessageSquare className="h-4 w-4" />
                    التعليقات
                  </TabsTrigger>
                  <TabsTrigger value="stats" className="gap-2">
                    <BarChart3 className="h-4 w-4" />
                    الإحصائيات
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="code" className="mt-4">
                  <Card className="p-4 bg-card border-card-border">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-muted-foreground">Lua Script</span>
                      <Button variant="outline" size="sm" onClick={handleCopyCode} data-testid="button-copy-code">
                        <Copy className="ml-2 h-4 w-4" />
                        نسخ الكود
                      </Button>
                    </div>
                    <pre className="overflow-x-auto rounded-lg bg-muted/50 p-4 text-sm font-mono text-foreground scrollbar-thin" dir="ltr">
                      <code>{script.code}</code>
                    </pre>
                  </Card>
                </TabsContent>

                <TabsContent value="description" className="mt-4">
                  <Card className="p-6 bg-card border-card-border">
                    <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                      {script.description || "لا يوجد وصف لهذا السكريبت."}
                    </p>
                  </Card>
                </TabsContent>

                <TabsContent value="comments" className="mt-4">
                  <Card className="p-6 bg-card border-card-border text-center">
                    <MessageSquare className="mx-auto h-12 w-12 text-muted-foreground/50 mb-4" />
                    <p className="text-muted-foreground">لا توجد تعليقات بعد.</p>
                    <Button variant="outline" className="mt-4" data-testid="button-add-comment">أضف تعليقاً</Button>
                  </Card>
                </TabsContent>

                <TabsContent value="stats" className="mt-4">
                  <Card className="p-6 bg-card border-card-border">
                    <div className="grid gap-4 sm:grid-cols-3">
                      <div className="text-center p-4 rounded-lg bg-muted/50">
                        <Eye className="mx-auto h-6 w-6 text-primary mb-2" />
                        <p className="text-2xl font-bold">{formatViews(script.views)}</p>
                        <p className="text-sm text-muted-foreground">مشاهدة</p>
                      </div>
                      <div className="text-center p-4 rounded-lg bg-muted/50">
                        <Heart className="mx-auto h-6 w-6 text-red-500 mb-2" />
                        <p className="text-2xl font-bold">{script.likes || 0}</p>
                        <p className="text-sm text-muted-foreground">إعجاب</p>
                      </div>
                      <div className="text-center p-4 rounded-lg bg-muted/50">
                        <TrendingUp className="mx-auto h-6 w-6 text-green-500 mb-2" />
                        <p className="text-2xl font-bold">{script.rating || 0}%</p>
                        <p className="text-sm text-muted-foreground">تقييم</p>
                      </div>
                    </div>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            <div className="space-y-6">
              <Card className="p-6 bg-card border-card-border">
                <div className="flex items-center gap-4 mb-4">
                  <Avatar className="h-14 w-14">
                    <AvatarImage src={script.authorAvatar || undefined} />
                    <AvatarFallback className="text-lg bg-muted">
                      {script.authorUsername?.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">@{script.authorUsername}</span>
                      {script.isVerified && (
                        <CheckCircle2 className="h-4 w-4 text-blue-500" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">مطور سكريبتات</p>
                  </div>
                </div>
                <Button className="w-full" data-testid="button-follow">متابعة</Button>
              </Card>

              <Card className="p-6 bg-card border-card-border">
                <h3 className="font-semibold mb-4">معلومات اللعبة</h3>
                <div className="flex items-center gap-3">
                  {script.gameIcon ? (
                    <img src={script.gameIcon} alt={script.gameName} className="h-12 w-12 rounded-lg object-cover" />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted text-lg font-bold text-muted-foreground">
                      {script.gameName?.substring(0, 2)}
                    </div>
                  )}
                  <div>
                    <p className="font-medium">{script.gameName}</p>
                    <p className="text-sm text-muted-foreground">روبلوكس</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-card border-card-border">
                <h3 className="font-semibold mb-4">إجراءات</h3>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start" onClick={handleCopyCode} data-testid="button-copy-sidebar">
                    <Copy className="ml-2 h-4 w-4" />
                    نسخ الكود
                  </Button>
                  <Button variant="outline" className="w-full justify-start" onClick={handleShare} data-testid="button-share">
                    <Share2 className="ml-2 h-4 w-4" />
                    مشاركة
                  </Button>
                  <Button variant="outline" className="w-full justify-start text-muted-foreground" data-testid="button-report">
                    <Flag className="ml-2 h-4 w-4" />
                    إبلاغ
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
