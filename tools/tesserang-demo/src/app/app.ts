import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  TngButton,
  TngCheckbox,
  TngColorModeSwitch,
  TngInputText,
  TngSelect,
  TngToast,
  TngToastHost,
} from 'tesserang';
import { TngDataGrid, TngGridColumn } from 'tesserang/data';

interface Member {
  id: number;
  name: string;
  role: string;
  city: string;
  seats: number;
  active: boolean;
}

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './app.css',
  imports: [
    ReactiveFormsModule,
    TngButton,
    TngCheckbox,
    TngColorModeSwitch,
    TngDataGrid,
    TngInputText,
    TngSelect,
    TngToastHost,
  ],
  template: `
    <header class="bar">
      <div>
        <h1>TesseraNG</h1>
        <p>Built from the packed library, not the source tree.</p>
      </div>
      <tng-color-mode-switch />
    </header>

    <section class="panel">
      <h2>Data grid</h2>
      <p class="hint">Click a header to sort, use the filters under it, or search. Select rows with the checkboxes.</p>
      <tng-data-grid
        [data]="members"
        [columns]="columns"
        dataKey="id"
        selectionMode="multiple"
        globalSearch
        exportable
        striped />
    </section>

    <section class="panel">
      <h2>Form with validation</h2>
      <p class="hint">Reactive forms, the same controls. Errors show after you touch a field.</p>
      <form [formGroup]="form" (ngSubmit)="submit()" novalidate class="form">
        <label for="name">Name</label>
        <input
          id="name"
          tngInputText
          fluid
          formControlName="name"
          autocomplete="off"
          [invalid]="bad('name')" />
        @if (bad('name')) {
          <small class="err">Enter a name of at least 2 characters.</small>
        }

        <label for="email">Email</label>
        <input
          id="email"
          tngInputText
          fluid
          type="email"
          formControlName="email"
          autocomplete="off"
          [invalid]="bad('email')" />
        @if (bad('email')) {
          <small class="err">Enter a valid email address.</small>
        }

        <label for="plan">Plan</label>
        <tng-select
          inputId="plan"
          fluid
          formControlName="plan"
          [options]="plans"
          placeholder="Choose a plan"
          [invalid]="bad('plan')" />
        @if (bad('plan')) {
          <small class="err">Choose a plan.</small>
        }

        <label class="check">
          <tng-checkbox [binary]="true" formControlName="terms" ariaLabel="Accept the terms" [invalid]="bad('terms')" />
          I accept the terms
        </label>
        @if (bad('terms')) {
          <small class="err">You need to accept the terms.</small>
        }

        <button tng-button type="submit">Send invite</button>
      </form>
    </section>

    <tng-toast position="bottom-center" />
  `,
})
export class App {
  private readonly fb = inject(FormBuilder);
  private readonly toast = inject(TngToast);

  protected readonly plans = ['Free', 'Team', 'Business'];

  protected readonly members: Member[] = [
    { id: 1, name: 'Asha Rao', role: 'Designer', city: 'Pune', seats: 3, active: true },
    { id: 2, name: 'Ben Carter', role: 'Engineer', city: 'Austin', seats: 12, active: true },
    { id: 3, name: 'Chen Wei', role: 'Engineer', city: 'Shanghai', seats: 8, active: false },
    { id: 4, name: 'Dara Okafor', role: 'Manager', city: 'Lagos', seats: 25, active: true },
    { id: 5, name: 'Elena Petrova', role: 'Designer', city: 'Berlin', seats: 5, active: true },
    { id: 6, name: 'Farid Haddad', role: 'Engineer', city: 'Beirut', seats: 9, active: false },
    { id: 7, name: 'Grace Liu', role: 'Manager', city: 'Toronto', seats: 40, active: true },
    { id: 8, name: 'Hiro Tanaka', role: 'Engineer', city: 'Osaka', seats: 15, active: true },
  ];

  protected readonly columns: TngGridColumn<Member>[] = [
    { field: 'name', header: 'Name', filter: 'text' },
    { field: 'role', header: 'Role', filter: 'select' },
    { field: 'city', header: 'City' },
    { field: 'seats', header: 'Seats', type: 'number', filter: 'range', align: 'end' },
    { field: 'active', header: 'Active', type: 'boolean', filter: 'boolean' },
  ];

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    plan: ['', Validators.required],
    terms: [false, Validators.requiredTrue],
  });

  protected bad(name: 'name' | 'email' | 'plan' | 'terms'): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || c.dirty);
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.toast.add({
      severity: 'success',
      summary: 'Invite sent',
      detail: 'Nothing is sent anywhere: this is a demo.',
    });
    this.form.reset();
  }
}
