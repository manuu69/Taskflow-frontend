import { Component, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CharacterListComponent } from "../../components/dragonball/character-list/character-list.component";
import { Character } from "../../interfaces/character";
import { CharacterAddComponent } from "../../components/dragonball/character-add/character-add.component";
import { DragonBallService } from '../../services/dragonball-service';



@Component({
    selector: 'app-dragonball-super-page',
    templateUrl: './dragonball-super-page.component.html',
    imports: [FormsModule, CharacterListComponent, CharacterAddComponent],
    standalone: true
})
export class DragonballSuperPageComponent {
    public dragonBallService = inject(DragonBallService);

    addDragonBallCharacter(character : Character): void {
        this.dragonBallService.addDragonBallCharacter(character);
    }
}