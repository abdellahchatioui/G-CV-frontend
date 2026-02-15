import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CvData, Experience, Formation, INITIAL_CV_DATA } from '../../core/models/cv.model';
import { CvApiService } from '../../core/services/cv-api.service';

@Component({
  selector: 'app-cv-builder',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cv-builder.component.html',
  styleUrls: ['./cv-builder.component.css']
})
export class CvBuilderComponent {
  // Use a copy of initial data to avoid reference issues
  cvData: CvData = JSON.parse(JSON.stringify(INITIAL_CV_DATA));
  
  // UI State
  photoPreview: string | null = null;
  message = '';
  messageType: 'success' | 'error' | '' = '';
  
  // Temporary Form States
  newExperience: Experience = this.initExperience();
  newFormation: Formation = this.initFormation();
  tempInputs = {
    competence: '',
    langue: '',
    loisir: ''
  };

  constructor(private cvService: CvApiService) {}

  // --- Actions: Lists Management ---

  addExperience() {
    if (this.newExperience.poste && this.newExperience.entreprise) {
      this.cvData.experiences.push({ ...this.newExperience });
      this.newExperience = this.initExperience();
    }
  }

  removeExperience(index: number) {
    this.cvData.experiences.splice(index, 1);
  }

  addFormation() {
    if (this.newFormation.diplome && this.newFormation.etablissement) {
      this.cvData.formations.push({ ...this.newFormation });
      this.newFormation = this.initFormation();
    }
  }

  removeFormation(index: number) {
    this.cvData.formations.splice(index, 1);
  }

  addItem(listName: 'competences' | 'langues' | 'loisirs', inputKey: 'competence' | 'langue' | 'loisir') {
    const value = this.tempInputs[inputKey].trim();
    if (value) {
      this.cvData[listName].push(value);
      this.tempInputs[inputKey] = '';
    }
  }

  removeItem(listName: 'competences' | 'langues' | 'loisirs', index: number) {
    this.cvData[listName].splice(index, 1);
  }

  // --- Actions: File Handling ---

  onPhotoSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;

    const file = input.files[0];
    
    // Validation
    if (file.size > 2 * 1024 * 1024) {
      this.showMessage('L\'image est trop grande (Max 2MB)', 'error');
      return;
    }
    if (!file.type.match(/image\/(jpeg|jpg|png)/)) {
      this.showMessage('Format non supporté (JPG/PNG uniquement)', 'error');
      return;
    }

    // Processing
    const reader = new FileReader();
    reader.onload = (e: any) => {
      this.photoPreview = e.target.result;
      this.cvData.photoBase64 = this.photoPreview?.split(',')[1] || '';
    };
    reader.readAsDataURL(file);
  }

  removePhoto() {
    this.cvData.photoBase64 = '';
    this.photoPreview = null;
  }

  // --- Actions: API Calls ---

  generatePdf() {
    if (!this.validateForm()) return;

    this.cvService.generatePdf(this.cvData).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `CV_${this.cvData.nom}_${this.cvData.prenom}.pdf`;
        link.click();
        window.URL.revokeObjectURL(url);
        this.showMessage('CV téléchargé avec succès!', 'success');
      },
      error: (err) => this.showMessage(err.message, 'error')
    });
  }

  previewHtml() {
    if (!this.validateForm()) return;

    this.cvService.generateHtml(this.cvData).subscribe({
      next: (html) => {
        const newWindow = window.open('', '_blank');
        if (newWindow) {
          newWindow.document.write(html);
          newWindow.document.close();
        }
        this.showMessage('Aperçu généré!', 'success');
      },
      error: (err) => this.showMessage(err.message, 'error')
    });
  }

  // --- Helpers ---

  private validateForm(): boolean {
    if (!this.cvData.prenom || !this.cvData.nom || !this.cvData.email) {
      this.showMessage('Veuillez remplir Prénom, Nom et Email', 'error');
      return false;
    }
    return true;
  }

  private showMessage(text: string, type: 'success' | 'error') {
    this.message = text;
    this.messageType = type;
    setTimeout(() => {
      this.message = '';
      this.messageType = '';
    }, 5000);
  }

  private initExperience(): Experience {
    return { poste: '', entreprise: '', lieu: '', dateDebut: '', dateFin: '', enCours: false, description: '' };
  }

  private initFormation(): Formation {
    return { diplome: '', etablissement: '', lieu: '', dateObtention: '', mention: '' };
  }
}