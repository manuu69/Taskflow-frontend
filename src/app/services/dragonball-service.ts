import { effect, Injectable, signal } from '@angular/core';
import { Character } from '../interfaces/character';


const loadFromLocalStorage = (): Character[] => {
    const data = localStorage.getItem('dragonball-characters');
    return data ? JSON.parse(data) : [];
}


@Injectable({providedIn: 'root'})
export class DragonBallService {
    constructor() { }
    name: string = '';
    power: number = 0;

    characters = signal<Character[]>(
        loadFromLocalStorage()

    );

    saveToLocalStrorage = effect(() => {
        localStorage.setItem('dragonball-characters', JSON.stringify(this.characters()));
    });


    addDragonBallCharacter(character : Character): void {
        this.characters.set([...this.characters(), character]);
    }
}