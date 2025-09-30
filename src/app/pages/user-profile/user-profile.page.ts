import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Toast } from '@capacitor/toast';
import { Preferences } from '@capacitor/preferences';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonInput,
  IonItem,
  IonButton,
  IonImg,
  IonLabel,
  IonButtons,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonDatetime,
  IonDatetimeButton,
  IonModal,
  IonText
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.page.html',
  styleUrls: ['./user-profile.page.scss'],
  standalone: true,
  imports: [
    IonText,
    IonCardContent,
    IonCardTitle,
    IonCardHeader,
    IonCard,
    IonButtons,
    IonLabel,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonInput,
    IonItem,
    IonButton,
    IonImg,
    IonDatetime,
    IonDatetimeButton,
    IonModal,
    CommonModule,
    RouterLink,
    ReactiveFormsModule
  ],
})
export class UserProfilePage implements OnInit {
  userForm!: FormGroup;
  photo: string | undefined = undefined;
  savedUser: any = null;

  minDate!: string;
  maxDate!: string;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    console.log('[ngOnInit] Iniciant component...');

    const today = new Date();
    this.maxDate = today.toISOString().split('T')[0];
    this.minDate = '1900-01-01';

    this.userForm = this.fb.group({
      name: ['', Validators.required],
      surname: ['', Validators.required],
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      birthdate: ['', Validators.required],
    });

    this.loadUserProfile();
  }

  async loadUserProfile() {
    console.log('[loadUserProfile] Intentant llegir usuari des de Preferences...');
    const { value } = await Preferences.get({ key: 'user-profile' });
    console.log('[loadUserProfile] Valor llegit de Preferences:', value);

    if (value) {
      this.savedUser = JSON.parse(value);
      console.log('[loadUserProfile] Usuari carregat:', this.savedUser);

      this.userForm.patchValue({
        name: this.savedUser.name,
        surname: this.savedUser.surname,
        username: this.savedUser.username,
        email: this.savedUser.email,
        birthdate: this.savedUser.birthdate,
      });

      this.photo = this.savedUser.photo;
      await this.showToast('Dades carregades correctament!');
    } else {
      console.log('[loadUserProfile] No hi ha cap usuari guardat a Preferences.');
    }
  }

  async takePhoto() {
    try {
      console.log('[takePhoto] Obrint càmera...');
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera,
      });

      this.photo = image.dataUrl;
      console.log('[takePhoto] Foto feta correctament.', this.photo);
      await this.showToast('Foto feta correctament!');
    } catch (error) {
      console.error('[takePhoto] Error fent la foto', error);
      await this.showToast('Error fent la foto 😢');
    }
  }

  async pickFromGallery() {
    try {
      console.log('[pickFromGallery] Obrint galeria...');
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Photos,
      });

      this.photo = image.dataUrl;
      console.log('[pickFromGallery] Foto seleccionada de la galeria.', this.photo);
      await this.showToast('Foto seleccionada de la galeria!');
    } catch (error) {
      console.error('[pickFromGallery] Error seleccionant foto', error);
      await this.showToast('Error seleccionant foto 😢');
    }
  }

  clearPhoto() {
    console.log('[clearPhoto] Esborrant foto...');
    this.photo = undefined;
  }

  async saveUser() {
    console.log('[saveUser] Guardant usuari...');
    if (this.userForm.valid) {
      this.savedUser = {
        ...this.userForm.value,
        photo: this.photo,
      };

      console.log('[saveUser] Dades a guardar:', this.savedUser);

      await Preferences.set({
        key: 'user-profile',
        value: JSON.stringify(this.savedUser),
      });

      console.log('[saveUser] Usuari guardat correctament a Preferences.');
      await this.showToast('Usuari guardat!');
    } else {
      console.warn('[saveUser] Formulari no vàlid!');
      await this.showToast('Omple tots els camps!');
    }
  }

  async showToast(msg: string) {
    console.log('[showToast] ' + msg);
    await Toast.show({
      text: msg,
      duration: 'short',
    });
  }

  onBirthdateChange(event: any) {
    const value = event.detail.value;
    console.log('[onBirthdateChange] Data seleccionada:', value);
    this.userForm.get('birthdate')?.setValue(value);
  }
}
