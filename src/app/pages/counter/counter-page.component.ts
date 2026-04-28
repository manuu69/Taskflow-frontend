import { Component, signal } from "@angular/core";

@Component({
    selector: 'app-counter-page',
    templateUrl: './counter-page.component.html',
    styleUrls: ['./counter-page.component.css']
})
export class CounterPageComponent 
{
    textico = '';
    count = 0;
    countSignal = signal(0);

    resetCounter() {
        this.countSignal.set(0);
    }

    increment(value: number) {
        if (this.count + value <= 10) {
            this.countSignal.update( n => n + value );
            this.textico = '';
        }else{
            this.textico = 'maximo alcanzado';
        }
    }

    decrement(value: number) {
        if (this.count - value >= 0) {
            this.countSignal.update( n => n - value );
            this.textico = '';
        }else{
            this.textico = 'minimo alcanzado';
        }
    }
}