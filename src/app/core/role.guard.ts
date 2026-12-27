import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService, Role } from './auth.service';

/**
 * Chỉ cho vào khi đã đăng nhập đúng vai trò. Sai vai trò thì về trang chủ của vai trò đó.
 * Chưa đổi mật khẩu được cấp thì luôn về màn Đặt mật khẩu mới.
 */
export const roleGuard =
  (role: Role): CanActivateFn =>
  () => {
    const auth = inject(AuthService);
    const router = inject(Router);
    if (!auth.isAuthenticated()) return router.createUrlTree(['/login']);
    if (auth.mustChangePassword()) return router.createUrlTree(['/change-password']);
    return auth.role() === role ? true : router.createUrlTree([auth.homeUrl()]);
  };
