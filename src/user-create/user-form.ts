import { FormControl, FormGroup, type NonNullableFormBuilder, Validators, } from '@angular/forms';
import type { IUser } from '../interfaces/IUser';

type ControlsOf<T> = {
  [K in keyof T]: T[K] extends object
    ? FormGroup<ControlsOf<T[K]>>
    : FormControl<T[K]>;
};

type UserFormGroup = FormGroup<ControlsOf<IUser>>;

export function createUserForm(fb: NonNullableFormBuilder, id = Date.now()): UserFormGroup {
  return fb.group({
    id,
    name: ['', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(100)
    ]],
    username: ['', [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(30)
    ]],
    email: ['', [
      Validators.required,
      Validators.email,
      Validators.maxLength(100)
    ]],
    address: fb.group({
      street: ['', [
        Validators.required,
        Validators.maxLength(100)]],
      suite: ['', Validators.maxLength(50)],
      city: ['', [
        Validators.required,
        Validators.maxLength(50)
      ]],
      zipcode: ['', [
        Validators.required,
        Validators.minLength(5),
        Validators.maxLength(10)
      ]],
      geo: fb.group({
        lat: ['', Validators.required],
        lng: ['', Validators.required],
      })
    }),
    phone: ['', [
      Validators.required,
      Validators.minLength(10),
      Validators.maxLength(25)
    ]],
    website: ['', Validators.maxLength(100)],
    company: fb.group({
      name: ['', [
        Validators.required,
        Validators.maxLength(50)
      ]],
      catchPhrase: ['', Validators.maxLength(200)],
      bs: ['', Validators.maxLength(100)],
    })
  });
}
