# Markov Metro

An epidemic you can run, drawn as a subway map. Everyone starts at Susceptible Square, and chance decides the next stop.

**[Run it in your browser](https://mwmckenzie.github.io/markov-metro-prototype/)** (made for computers, about 23 MB to load)

![The map on day 70: small white trains run on most lines between Susceptible Square, Transmission Central, Incubation Station, Infectious Junction and Immunity Plaza](docs/day-70.png)

## How to use it

Click **Simulate**. Each click runs seven days, and the trains show where people went. Keep clicking and watch the outbreak spread through the network. Reload the page to start again from day 0.

Hold **Ctrl** and scroll to zoom, and drag with the right mouse button to move the map. In full screen, scrolling alone zooms.

Below the map, the page explains the stations and lets you follow one passenger through the network, day by day.

More trains mean more people. The number of trains grows slowly, so a few extra trains can mean many more people.

## How to read the map

The **stations** are the stages of the disease:

| Station | What happens there |
| --- | --- |
| Susceptible Square | people who can still catch it |
| Transmission Central | where they meet someone infectious |
| Incubation Station | infected, but not infectious yet |
| Infectious Junction | the ways part: with or without symptoms, or to the hospital |
| Hospital | hospitalized and critical cases |
| Immunity Plaza | recovered, for now |
| Dead End | the line that doesn't come back |

The **colors** are the groups of people:

| Color | Group |
| --- | --- |
| light blue | susceptible |
| green | exposed |
| yellow | infectious, with symptoms |
| orange | infectious, without symptoms |
| red | hospitalized |
| purple | critical |
| brown | deceased |
| dark blue | recovered |

A **loop** back to the same station means staying another day. The dark blue line from Immunity Plaza to Susceptible Square means that immunity can fade, so the outbreak can come back.

## The math behind it

This is a [Markov chain](https://en.wikipedia.org/wiki/Markov_chain): where you go next depends only on where you are now, not on how you got there. The stages follow the SEIR model of epidemics (susceptible, exposed, infectious, recovered), with extra stops for the hospital.

The model doesn't move averages around. For each person at a junction it draws a random number, every day. That is why no two runs are quite the same.

It's a model for exploring, not a forecast of a real disease.

## Related projects

- [Markov Chain Sim Explorer](https://mwmckenzie.github.io/markov-chain-sim-explorer-v2/): the full machine, with every pump, splitter and sensor.
- [MarkovChainSim](https://github.com/mwmckenzie/MarkovChainSim): the source of the simulation engine.
- [Modeling Uncertainty](https://mwmckenzie.github.io/modeling-uncertainty/): where it began in 2020, with the same outbreak run 1,000 times.

## About this repository

Made with Unity in March 2023. This repository holds the finished web version, not the Unity project. The map is in `Build/`; the page around it is `index.html` and `page/`, plain HTML, CSS and JavaScript. The font is [Overpass](https://github.com/RedHatOfficial/Overpass), under the SIL Open Font License. To run it on your own computer:

```sh
python -m http.server 8000
```

Then open http://localhost:8000.

Created by Matthew McKenzie. Copyright 2023.
