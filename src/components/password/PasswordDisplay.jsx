
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Copy, RefreshCw, Eye, EyeOff, Key } from 'lucide-react';

export default function PasswordDisplay({ 
  password, 
  showPassword, 
  onToggleVisibility, 
  onCopy, 
  onRegenerate, 
  isGenerating,
  translations: t 
}) {
  return (
    <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
      <CardHeader className="pb-6">
        <CardTitle className="flex items-center gap-2 text-xl">
          <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
            <Key className="w-4 h-4 text-indigo-600" />
          </div>
          {t.generatedPassword}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* عرض كلمة المرور */}
        <div className="relative">
          <Input
            type={showPassword ? "text" : "password"}
            value={password}
            readOnly
            className="h-14 pl-24 text-lg font-mono bg-slate-50 border-slate-200 focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100"
            placeholder="اضغط على إنشاء لتوليد كلمة مرور..."
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleVisibility}
              className="h-8 w-8 hover:bg-slate-200"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>

        {/* أزرار الإجراءات */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            onClick={onCopy}
            disabled={!password}
            className="h-12 bg-green-600 hover:bg-green-700 text-white font-medium rounded-xl shadow-lg transition-all duration-300"
          >
            <Copy className="w-4 h-4 mr-2" />
            {t.copyPassword}
          </Button>

          <Button
            onClick={onRegenerate}
            disabled={isGenerating}
            variant="outline"
            className="h-12 border-slate-300 hover:bg-slate-50 font-medium rounded-xl transition-all duration-300"
          >
            {isGenerating ? (
              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <RefreshCw className="w-4 h-4 mr-2" />
            )}
            {t.regenerate}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
