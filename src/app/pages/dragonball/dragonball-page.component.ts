import { Component, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";

interface Character {
    id: number;
    name: string;
    power: number;
}

@Component({
    selector: 'app-dragonball-page',
    templateUrl: './dragonball-page.component.html',
    imports: [FormsModule],
    standalone: true
})
export class DragonballPageComponent {
name: string = '';
power: number = 0;

    characters = signal<Character[]>([
        { id: 1, name: 'Goku', power: 15000 },
        { id: 2, name: 'Vegeta', power: 14500 },
        { id: 3, name: 'Piccolo', power: 13000 }

    ]);

    addDragonBallCharacter(name: string, power: number): void {

        if (name.trim().length === 0 || power <= 0) return;
        const newCharacter: Character = {
            id: Math.max(...this.characters().map(c => c.id)) + 1,
            name,
            power
        };
        this.characters.set([...this.characters(), newCharacter]);
    }
}