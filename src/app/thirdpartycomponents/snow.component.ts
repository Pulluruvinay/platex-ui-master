import { Component, OnInit } from '@angular/core';

declare function loadSnowPreset(_: any);
declare const tsParticles: any;
declare const Fireworks: any;

@Component({
  selector: 'pla-snow',
  template: `<div id="tsparticles"></div>`,
  styles: [
    `
      :host,
      .root {
        width: 100%;
        height: calc(100% - 53px);
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        top: 53px;
        pointer-events: none;
      }
      #tsparticles {
        height: 100%;
      }
      #tsparticles canvas {
        background-color: transparent !important;
      }
    `,
  ],
})
export class SnowComponent implements OnInit {
  private particles: 'snow' | 'fireworks' = 'fireworks';
  constructor() {}

  ngOnInit() {
    setTimeout(() => {
      this.buildParticles();
    }, 100);
  }

  private buildParticles(): void {
    (async () => {
      if (this.particles == 'fireworks') {
        const container = document.querySelector('#tsparticles');
        const fireworks = new Fireworks.default(container, {
          ...fireworkConfig,
        });
        fireworks.start();
        return;
      }

      if (this.particles == 'snow') {
        await loadSnowPreset(tsParticles);
        await tsParticles.load({ ...snowConfig });
      }
    })();
  }
}

const snowConfig = {
  id: 'tsparticles',
  options: {
    preset: 'snow', // Load the selected preset
    background: {
      color: {
        value: 'transparent',
      },
    },
    fullScreen: {
      enable: false, // Disable fullscreen mode
    },
    particles: {
      move: {
        direction: 'bottom', // Control snowflake movement direction
        outModes: {
          bottom: 'out', // Snowflakes go out at the bottom
        },
        speed: 0.3, // Adjust this value to slow down or speed up the snowflakes
      },
      size: {
        animation: {
          speed: 0.3, // Adjust this to slow down size animation
          enable: true, // Enable size animation
        },
      },
    },
  },
};
const fireworkConfig = {
  autoresize: true,
  opacity: 0.5,
  acceleration: 1,
  friction: 0.97,
  gravity: 1.5,
  particles: 20,
  traceLength: 3,
  traceSpeed: 3,
  explosion: 10,
  intensity: 10,
  flickering: 50,
  lineStyle: 'round',
  hue: {
    min: 0,
    max: 360,
  },
  delay: {
    min: 70,
    max: 100,
  },
  rocketsPoint: {
    min: 0,
    max: 100,
  },
  lineWidth: {
    explosion: {
      min: 1,
      max: 4,
    },
    trace: {
      min: 0.1,
      max: 1,
    },
  },
  brightness: {
    min: 50,
    max: 80,
  },
  decay: {
    min: 0.015,
    max: 0.05,
  },
  mouse: {
    click: false,
    move: false,
    max: 1,
  },
};
