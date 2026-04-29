import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ServerComponent } from './server/server.component';
import { Servers } from './servers/servers';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ServerComponent, Servers],
  templateUrl: './app.html',
  // styleUrl: './app.scss'
  styles: [`
    h3{
      color: red;
    }
    
    
    
    
    `]
})
export class App {
  protected readonly title = signal('first-webapp');
}
