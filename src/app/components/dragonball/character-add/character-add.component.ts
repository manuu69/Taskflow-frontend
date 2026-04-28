import { ChangeDetectionStrategy, Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Character } from '../../../interfaces/character';

@Component({
  selector: 'dragonball-character-add',
  imports: [FormsModule],
  templateUrl: './character-add.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CharacterAddComponent { 
    name: string = '';
    power: number = 0;

    newCharacter = output<Character>();

    addDragonBallCharacter(name: string, power: number): void {
        if (name.trim().length === 0 || power <= 0) return;
        const newCharacter: Character = {
            id: Math.random() + 1,
            name,
            power
        };
        console.log({name, power});
        this.newCharacter.emit(newCharacter);
    }
}
