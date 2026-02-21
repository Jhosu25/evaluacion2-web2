import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UsuarioService } from '../../services/usuario-service';


@Component({
  selector: 'app-registro',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css'
})
export class RegistroComponent {

  private fb = inject(FormBuilder);
  private usuarioService = inject(UsuarioService);
  private router = inject(Router);

  reglaPassword = '^(?=.*[A-Za-z])(?=.*\\d)[A-Za-z\\d]{8,}$';
  reglaEmail = '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$';

  formRegistro = this.fb.group(
    {
      email: ['', [Validators.required, Validators.pattern(this.reglaEmail)]],
      password: ['', [Validators.required, Validators.pattern(this.reglaPassword)]],
      repeatPassword: ['', Validators.required]
    },
    { validators: this.validarPasswords }
  );

  // Valida que password y repeatPassword sean iguales
  validarPasswords(control: AbstractControl): ValidationErrors | null {
    const inputPassword = control.get('password')?.value;
    const inputRepeatPassword = control.get('repeatPassword')?.value;
    return inputPassword === inputRepeatPassword ? null : { noCoinciden: true };
  }

  registrar(): void {
    if (this.formRegistro.valid) {
      const nuevoUsuario = {
        name: this.formRegistro.value.email!,
        email: this.formRegistro.value.email!,
        phone: '',
        password: this.formRegistro.value.password!,
        rol: 'EMPLEADO' as 'EMPLEADO'
      };

      this.usuarioService.postUsuarios(nuevoUsuario).subscribe(() => {
        alert('Cuenta creada con éxito');
        this.router.navigate(['/login']);
      });
    }
  }
}