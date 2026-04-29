import { Component, signal } from '@angular/core';
import { ServerComponent } from '../server/server.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-servers',
  imports: [ServerComponent, FormsModule],
  templateUrl: './servers.html',
  styleUrl: './servers.scss',
})
export class Servers {
  allowNewServer = signal(false);
  serverCreationStatus = signal('No server created!');
  serverName = signal('');

  constructor(){
    setTimeout(() => {
      this.allowNewServer.set(true);
    }, 2000);
  }

  onCreateServer(){
    this.serverCreationStatus.set('Server has been created!');
    setTimeout(() => {
      this.serverCreationStatus.set("No server created!");
    }, 3000);
  }

  onUpdateServerName(event: any) {
    const inputElement = event.target as HTMLInputElement;
    this.serverName.set(inputElement.value);



  }
}
