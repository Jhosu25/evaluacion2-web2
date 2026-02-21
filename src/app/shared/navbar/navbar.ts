import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  public servicioAuth = inject(AuthService);
  private router = inject(Router);

  cerrarSesion() {
    this.servicioAuth.logout();
    this.router.navigate(['/login']);
  }
  
}
