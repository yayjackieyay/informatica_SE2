let toestand = 1
let timerEindtijd = input.runningTime() + 1000
basic.forever(function () {
    if (toestand == 1) {
        if (input.runningTime() >= timerEindtijd) {
            basic.showIcon(IconNames.Heart)
            timerEindtijd = input.runningTime() + 1000
        }
    }
    if (toestand == 2) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            `)
        timerEindtijd = input.runningTime() + 1000
        toestand = 1
    }
})
