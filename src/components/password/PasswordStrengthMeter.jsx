import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Shield, TrendingUp } from 'lucide-react';

export default function PasswordStrengthMeter({ password, translations: t }) {
  // حساب قوة كلمة المرور
  const calculatePasswordStrength = (password) => {
    if (!password) return { score: 0, label: t.weak, color: 'bg-red-500', bgColor: 'bg-red-50', textColor: 'text-red-700' };
    
    let score = 0;
    let feedback = [];
    
    // طول كلمة المرور
    if (password.length >= 8) score += 25;
    if (password.length >= 12) score += 25;
    
    // تنوع الأحرف
    if (/[a-z]/.test(password)) score += 10;
    if (/[A-Z]/.test(password)) score += 10;
    if (/[0-9]/.test(password)) score += 15;
    if (/[^A-Za-z0-9]/.test(password)) score += 15;
    
    // تحديد المستوى واللون
    if (score < 30) {
      return { score, label: t.weak, color: 'bg-red-500', bgColor: 'bg-red-50', textColor: 'text-red-700' };
    } else if (score < 60) {
      return { score, label: t.medium, color: 'bg-orange-500', bgColor: 'bg-orange-50', textColor: 'text-orange-700' };
    } else if (score < 80) {
      return { score, label: t.strong, color: 'bg-blue-500', bgColor: 'bg-blue-50', textColor: 'text-blue-700' };
    } else {
      return { score, label: t.veryStrong, color: 'bg-green-500', bgColor: 'bg-green-50', textColor: 'text-green-700' };
    }
  };

  const strength = calculatePasswordStrength(password);

  return (
    <Card className={`shadow-lg border-0 ${strength.bgColor}/80 backdrop-blur-sm`}>
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center justify-between text-lg">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 ${strength.bgColor} rounded-lg flex items-center justify-center`}>
              <TrendingUp className={`w-4 h-4 ${strength.textColor}`} />
            </div>
            {t.strength}
          </div>
          <Badge variant="outline" className={`${strength.bgColor} ${strength.textColor} border-current`}>
            {strength.label}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <Progress 
            value={strength.score} 
            className="h-3 bg-slate-200" 
            style={{
              background: 'rgb(226 232 240)'
            }}
          />
          <div className="flex justify-between text-sm">
            <span className="text-slate-600">0%</span>
            <span className={strength.textColor + ' font-medium'}>
              {strength.score}%
            </span>
            <span className="text-slate-600">100%</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}