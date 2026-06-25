import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { SeoService } from '../../core/services/seo.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class ContactComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly http = inject(HttpClient);
  private readonly seo = inject(SeoService);

  readonly sent = signal(false);
  readonly sending = signal(false);
  readonly error = signal('');

  readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    message: ['', [Validators.required, Validators.minLength(10)]],
    car_ref: [''],
  });

  ngOnInit(): void {
    this.seo.set({
      title: 'Contact — NextCar Cluj',
      description: 'Contactează-ne pentru informații despre mașini, finanțare sau orice alte întrebări. Suntem la dispoziția ta.',
    });
  }

  submit(): void {
    if (this.form.invalid) return;
    this.sending.set(true);
    this.http.post(`${environment.apiUrl}/contact`, this.form.value).subscribe({
      next: () => { this.sent.set(true); this.sending.set(false); },
      error: () => { this.error.set('A apărut o eroare. Încearcă din nou.'); this.sending.set(false); },
    });
  }
}
