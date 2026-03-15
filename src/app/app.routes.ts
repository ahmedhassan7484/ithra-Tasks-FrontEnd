import { Routes } from '@angular/router';
import { ProductList } from './pages/products/product-list/product-list'; 

export const routes: Routes = [
    // 1. أول ما يفتح الموقع يروح للـ Login
    {
        path: '', 
        redirectTo: 'login', 
        pathMatch: 'full' 
    },
    {
        path: 'login',
        loadComponent: () => import('./pages/auth/login/login') // تأكد من المسار عندك
            .then(m => m.Login)
    },
    {
        path: 'register',
        loadComponent: () => import('./pages/auth/register/register') // تأكد من المسار عندك
            .then(m => m.Register)
    },
    {
        path: 'product-list',
        component: ProductList
    },
    {
        path: 'create-product',
        loadComponent: () => import('./pages/products/create-product/create-product')
            .then(m => m.CreateProductComponent)
    }
];