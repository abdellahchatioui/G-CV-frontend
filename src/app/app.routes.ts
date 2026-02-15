import { Routes } from '@angular/router';
import { CvBuilderComponent } from './features/cv-builder/cv-builder.component';
import { CvsComponent } from './pages/cvs/cvs.component';
import { BlogComponent } from './pages/blog/blog.component';

export const routes: Routes = [
  { path: '', component: CvBuilderComponent },
  { path: 'cvs', component: CvsComponent },
  { path: 'blog', component: BlogComponent },
  { path: '**', redirectTo: '' }
];
