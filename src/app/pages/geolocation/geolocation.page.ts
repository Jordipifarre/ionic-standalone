import { Component, OnInit, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonText, IonTabButton } from '@ionic/angular/standalone';
import { Geolocation } from '@capacitor/geolocation';
import { Capacitor } from '@capacitor/core';
import { Clipboard } from '@capacitor/clipboard';  
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-geolocation',
  templateUrl: './geolocation.page.html',
  styleUrls: ['./geolocation.page.scss'],
  standalone: true,
  imports: [IonContent, IonButton, IonText, CommonModule, FormsModule, RouterLink]
})
export class GeolocationPage implements OnInit {

  latitude: number | null = null;
  longitude: number | null = null;
  errorMsg: string | null = null;
  loading = false;
  savedPosition: string | null = null; // Solo string | null

  constructor(private zone: NgZone) { }

  ngOnInit() { }

  async getCurrentPosition() {
    this.loading = true;
    this.errorMsg = null;

    if (Capacitor.getPlatform() === 'web') {
      this.getCurrentPositionWeb();
      this.loading = false;  
    } else {
      await this.getCurrentPositionNative();
      this.loading = false;
    }
  }

  async getCurrentPositionNative() {
    try {
      const permissions = await Geolocation.requestPermissions();

      if (permissions.location === 'denied') {
        this.errorMsg = 'Permís de localització denegat';
        return;
      }

      const coordinates = await Geolocation.getCurrentPosition({
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 10000
      });

      this.latitude = coordinates.coords.latitude;
      this.longitude = coordinates.coords.longitude;
      this.errorMsg = null;
    } catch (err) {
      this.errorMsg = 'No s\'ha pogut obtenir la posició: ' + err;
      this.latitude = null;
      this.longitude = null;
    }
  }

  getCurrentPositionWeb() {
    if (!('geolocation' in navigator)) {
      this.errorMsg = 'Geolocalització no suportada al navegador.';
      this.loading = false;
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        this.zone.run(() => {
          this.latitude = position.coords.latitude;
          this.longitude = position.coords.longitude;
          this.errorMsg = null;
          this.loading = false;
        }); 
      },
      (error) => {
        this.zone.run(() => {
          this.errorMsg = 'Error obtenint la posició: ' + error.message;
          this.latitude = null;
          this.longitude = null;
          this.loading = false;
        });
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 10000
      }
    );
  }

  reset() {
    this.latitude = null;
    this.longitude = null;
    this.errorMsg = null;
    this.loading = false;
    this.savedPosition = null;
  }

  async copyPositionToClipboard() {
    if (this.latitude !== null && this.longitude !== null) {
      const text = `Latitud: ${this.latitude.toFixed(6)}, Longitud: ${this.longitude.toFixed(6)}`;
      await Clipboard.write({ string: text });
      console.log('Posició copiada al portapapers:', text);
    }
  }

  async savePositionToFile() {
    if (this.latitude !== null && this.longitude !== null) {
      const text = `Latitud: ${this.latitude.toFixed(6)}, Longitud: ${this.longitude.toFixed(6)}`;
      try {
        await Filesystem.writeFile({
          path: 'position.txt',
          data: text,
          directory: Directory.Documents,
          encoding: Encoding.UTF8,
        });
        console.log('Posició guardada en fitxer:', text);

        // Aquí actualitzem savedPosition per mostrar la posició guardada a la UI
        this.savedPosition = text;

      } catch (e) {
        console.error('Error guardant fitxer:', e);
      }
    }
  }

  async readPositionFromFile() {
    try {
      const contents = await Filesystem.readFile({
        path: 'position.txt',
        directory: Directory.Documents,
        encoding: Encoding.UTF8,
      });

      if (typeof contents.data === 'string') {
        this.savedPosition = contents.data;
      } else {
        
        this.savedPosition = await contents.data.text();
      }

      console.log('Posició llegida de fitxer:', this.savedPosition);
    } catch (e) {
      console.error('Error llegint fitxer:', e);
      this.savedPosition = null;
    }
  }
}
