let Distance = 0
input.onButtonPressed(Button.A, function () {
	
})
basic.forever(function () {
    Distance = sonar.ping(
    DigitalPin.P1,
    DigitalPin.P2,
    PingUnit.Centimeters
    )
    if (Distance < 38) {
        music.setBuiltInSpeakerEnabled(true)
        basic.showIcon(IconNames.No)
        music.play(music.builtinPlayableSoundEffect(soundExpression.hello), music.PlaybackMode.InBackground)
    } else {
        basic.showIcon(IconNames.Yes)
        music.setBuiltInSpeakerEnabled(false)
    }
})
