import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Product } from '../../../services/product';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-product',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-product.html',
  styleUrls: ['./create-product.css']
})
export class CreateProductComponent implements OnInit {
  
  productForm!: FormGroup;
  isSubmitting = false; 
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private fb: FormBuilder, 
    private productService: Product, 
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  
  private initForm() {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      price: [null, [Validators.required, Validators.min(1)]],
      stock: [null, [Validators.required, Validators.min(0)]],
      category: ['', Validators.required]
    });
  }

 
  submitForm() {
    if (this.productForm.invalid) {
      this.markFormGroupTouched(this.productForm);
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';
    this.successMessage = '';

   
    this.productService.createProduct(this.productForm.value).subscribe({
      next: (response) => {
        this.isSubmitting = false;
        this.successMessage = ' تم إضافة المنتج بنجاح!';
        
        this.router.navigate(['/product-list']);
        setTimeout(() => {
          this.productForm.reset();
          
        }, 1500);
      },
      error: (err) => {
        this.isSubmitting = false;
        console.error('API Error:', err);
        
        if (err.status === 401) {
          this.errorMessage = ' غير مسموح لك بالإضافة، يرجى تسجيل الدخول أولاً.';
        } else {
          this.errorMessage = ' حدث خطأ أثناء الاتصال بالسيرفر، حاول مرة أخرى.';
        }
      }
    });
  }

 
  private markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
      if ((control as any).controls) {
        this.markFormGroupTouched(control as FormGroup);
      }
    });
  }
}