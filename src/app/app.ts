import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./components/shared/navbar/navbar";
import { FormsModule } from '@angular/forms';
import { ProjectListComponent } from './components/project-list/project-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, FormsModule],
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('');
}
