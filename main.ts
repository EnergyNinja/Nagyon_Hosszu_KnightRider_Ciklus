let Oszlop = 0
let Sor = 0
basic.forever(function () {
    if (Sor == 0) {
        led.plot(Oszlop, Sor)
        basic.pause(500)
        Oszlop += 1
        basic.clearScreen()
        if (Oszlop == 5) {
            Oszlop = 0
            Sor = 1
        }
    }
    if (Sor == 1) {
        led.plot(Oszlop, Sor)
        basic.pause(500)
        Oszlop += 1
        basic.clearScreen()
        if (Oszlop == 5) {
            Oszlop = 0
            Sor = 2
        }
    }
    if (Sor == 2) {
        led.plot(Oszlop, Sor)
        basic.pause(500)
        Oszlop += 1
        basic.clearScreen()
        if (Oszlop == 5) {
            Oszlop = 0
            Sor = 3
        }
    }
    if (Sor == 3) {
        led.plot(Oszlop, Sor)
        basic.pause(500)
        Oszlop += 1
        basic.clearScreen()
        if (Oszlop == 5) {
            Oszlop = 0
            Sor = 4
        }
    }
    if (Sor == 4) {
        led.plot(Oszlop, Sor)
        basic.pause(500)
        Oszlop += 1
        basic.clearScreen()
        if (Oszlop == 5) {
            Oszlop = 0
            Sor = 0
        }
    }
})
