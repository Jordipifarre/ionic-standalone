import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonImg } from '@ionic/angular/standalone';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Toast } from '@capacitor/toast';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-camera',
  templateUrl: './camera.page.html',
  styleUrls: ['./camera.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonImg, CommonModule, FormsModule, RouterLink]
})
export class CameraPage implements OnInit {

  photo: string | undefined = undefined;

  constructor() { }

  ngOnInit() { }

  async takePhoto() {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera
      });

      this.photo = image.dataUrl;
      await this.showToast('Foto feta correctament!');
    } catch (error) {
      console.error('Error fent la foto', error);
      await this.showToast('Error fent la foto 😢');
    }
  }

  async pickFromGallery() {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Photos
      });

      this.photo = image.dataUrl;
      await this.showToast('Foto seleccionada de la galeria!');
    } catch (error) {
      console.error('Error seleccionant foto', error);
      await this.showToast('Error seleccionant foto 😢');
    }
  }

  clearPhoto() {
    this.photo = undefined;
  }

  async showToast(msg: string = 'Hola! Això és un toast de prova 😊') {
    await Toast.show({
      text: msg,
      duration: 'short'
    });
  }

}
