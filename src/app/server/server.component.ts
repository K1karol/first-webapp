import { Component } from "@angular/core";

@Component({
    selector: 'app-server',
    standalone: true,
    templateUrl: './server.component.html',
    styles: [`
        p{
            color: grey;
        }
        
        `]
})

export class ServerComponent{
    serverId: number = 10;
    serverStatus: string = 'offline';

     getServerStatus (){
        return this.serverStatus;
    }
}