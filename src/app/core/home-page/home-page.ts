import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import 'codeframe-bridge';

@Component({
  selector: 'app-home-page',
  imports: [FormsModule],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {
  textValue = '';

  response = signal<string>('');

  ngOnInit() {}

  sendToCpp() {
    if (!this.textValue.trim()) return;

    // 1. Prepare JSON argument (like in your Bun code)
    const args = JSON.stringify([this.textValue]);

    // 2. Call the bound C++ function

    codeframe
      .log(args)
      .then((response) => {
        this.response.set(response);
        console.log('C++ responded:', response);
      })
      .catch((err) => console.error('C++ call error:', err));
  }
}
