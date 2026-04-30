import { Component, signal } from '@angular/core';
import { ServerComponent } from '../server/server.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-servers',
  standalone: true,
  imports: [ServerComponent, FormsModule, CommonModule],
  templateUrl: './servers.html',
  styleUrl: './servers.scss',
})
export class Servers {
  allowNewServer = signal(false);
  serverCreationStatus = signal('No server created!');
  serverName = signal('TestServer');
  serverCreated = signal(false);
  servers = ['Testserver', 'Testserver2'];

  constructor(){
    setTimeout(() => {
      this.allowNewServer.set(true);
    }, 2000);
  }

  onCreateServer(){
    this.serverCreated.set(true);
    this.servers.push(this.serverName());
    // this.serverCreationStatus.set('Server has been created! Name is '+this.serverName());
    alert('Server has been created! Name is '+this.serverName());
    setTimeout(() => {
      // this.serverCreationStatus.set("No server created!");
      this.serverCreated.set(false);
    }, 3000);


  }

  onUpdateServerName(event: any) {
    const inputElement = event.target as HTMLInputElement;
    this.serverName.set(inputElement.value);



  }
}
