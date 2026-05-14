import { Component } from '@angular/core';
import axios from 'axios';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {

  API_URL = 'https://angular-modelo-predictivo-cc1m.onrender.com';

  image: File | null = null;

  prediction = '';

  imageName = '';

  probs: any = null;

  handleFileChange(event: any) {

    this.image = event.target.files[0];

    this.prediction = '';

    this.imageName = '';

    this.probs = null;

  }

  async handleSubmit() {

    if (!this.image) return;

    const formData = new FormData();

    formData.append('image', this.image);

    try {

      const res = await axios.post(
        `${this.API_URL}/api/clasificar`,
        formData
      );

      const data = res.data;

      this.prediction = data.prediction;

      this.imageName = data.image_name;

      this.probs = data.probs;

    }

    catch (error) {

      alert('Error al clasificar imagen');

      console.error(error);

    }

  }

  get imageUrl() {

    return this.imageName

      ? `${this.API_URL}/uploads/${this.imageName}`

      : '';

  }

  get graphUrl() {

    return this.imageName

      ? `${this.API_URL}/uploads/probabilidades.png`

      : '';

  }

}