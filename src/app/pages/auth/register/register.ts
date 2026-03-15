import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
 
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  // تعريف الكائن بناءً على الـ DTO الخاص بك
  regData = {
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 0 // القيمة الافتراضية للـ User حسب الـ Enum
  };

  isSubmitting = false;

  constructor(private authService: AuthService, private router: Router) {}

  onRegister() {
    // 1. تحقق بسيط من تطابق كلمة السر قبل الإرسال للسيرفر
    if (this.regData.password !== this.regData.confirmPassword) {
      alert('الكلمتان غير متطابقتين!');
      return;
    }

    this.isSubmitting = true;

    // 2. إرسال البيانات للـ API
    this.authService.register(this.regData).subscribe({
      next: (response: any) => {
        this.isSubmitting = false;
        alert('تم إنشاء الحساب بنجاح!');
        
        // إذا كان الـ API يرجع توكن فوراً بعد التسجيل، نحفظه
        if (response.token) {
          localStorage.setItem('token', response.token);
        }

       
        this.router.navigate(['/create-product']);
      },
      error: (err) => {
        this.isSubmitting = false;
        console.error(err);
        alert('فشل التسجيل: ' + (err.error?.message || 'حدث خطأ ما'));
      }
    });
  }
}
