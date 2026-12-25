"use strict";
const defaultTrip={
  "version": 1,
  "title": "Three days in New York City",
  "days": [
    {
      "id": "christmas-midtown",
      "date": "2026-12-25",
      "zone": "America/New_York",
      "place": "Midtown Manhattan",
      "title": "Christmas in Midtown",
      "note": "A NYC travel advisory runs through Friday. Check the current forecast and transit before leaving. Start at Grand Central. If the sidewalks are still rough, switch to the indoor route.",
      "links": [
        {
          "label": "NYC travel advisory",
          "url": "https://www.nyc.gov/site/em/about/press-releases/20261222_pr-NYCEM-Issues-TA-Ahead-Of-Heavy-Rain-And-Gusty-Winds.page"
        },
        {
          "label": "Manhattan forecast",
          "url": "https://beta.weather.gov/forecast/county/36061/"
        },
        {
          "label": "MTA service status",
          "url": "https://www.mta.info/alerts"
        }
      ],
      "stops": [
        {
          "id": "grand-central",
          "title": "Grand Central Main Concourse",
          "kind": "flexible",
          "start": "2026-12-25T10:45-05:00",
          "end": "2026-12-25T11:30-05:00",
          "address": "Grand Central Terminal, 89 E 42nd St, New York, NY 10017",
          "note": "Start indoors with the Main Concourse ceiling and information-booth clock. The terminal is open daily 5:15 a.m.–2 a.m. Shops and restaurants set their own holiday hours.",
          "source": "https://grandcentralterminal.com/visit/",
          "guide": {
            "hours": "Daily, 5:15 a.m.–2 a.m.",
            "cost": "Free to enter.",
            "entry": "89 E 42nd St at Park Avenue. From the station, follow signs for Main Concourse.",
            "steps": [
              "Go to the center of the Main Concourse for the information-booth clock and a clear look at the ceiling.",
              "Walk up to a balcony for the overview, or stay at floor level and circle the concourse.",
              "If you have time, follow Dining Concourse signs downstairs. The vaulted passage by the Oyster Bar is the Whispering Gallery."
            ],
            "headsUp": "Grand Central’s 2026 Holiday Fair ended December 24. The terminal stays open, but retail and dining hours vary.",
            "checked": "2026-12-24",
            "links": [
              {
                "label": "Terminal hours and transit",
                "url": "https://grandcentralterminal.com/visit/"
              },
              {
                "label": "Terminal map",
                "url": "https://grandcentralterminal.com/terminal-map/"
              }
            ]
          }
        },
        {
          "id": "lodge-coffee",
          "title": "Optional hot chocolate at The Lodge",
          "kind": "flexible",
          "start": "2026-12-25T11:45-05:00",
          "end": "2026-12-25T12:10-05:00",
          "address": "The Lodge, northeast corner of the Bryant Park rink deck, New York, NY 10018",
          "note": "If the weather has eased, walk west along 42nd Street from Grand Central. Bryant Park lists The Lodge as open Christmas Day, and its Café ’cito serves hot chocolate. The food hall is open-air.",
          "source": "https://bryantpark.org/activities/the-lodge",
          "guide": {
            "hours": "Christmas Day on regular hours. The Lodge lists a 10 a.m. opening.",
            "cost": "Pay per item.",
            "entry": "Northeast corner of the Bryant Park rink deck. Enter the park from Sixth Avenue or West 42nd Street.",
            "steps": [
              "Go to Café ’cito for hot chocolate, churros, or a sandwich.",
              "If you’d rather save time, skip this stop and go straight to the shops at noon.",
              "Use the rink as your landmark for meeting back up."
            ],
            "headsUp": "The food hall is open-air. Switch to the indoor route if you need an indoor stop.",
            "checked": "2026-12-24",
            "links": [
              {
                "label": "The Lodge hours and vendors",
                "url": "https://bryantpark.org/activities/the-lodge"
              },
              {
                "label": "Day-of park status",
                "url": "https://bryantpark.org/"
              }
            ]
          },
          "leg": {
            "mode": "walking",
            "time": "10–15 min",
            "note": "Exit onto East 42nd Street and walk west until Sixth Avenue. Enter Bryant Park and look toward the rink."
          }
        },
        {
          "id": "bryant-shops",
          "title": "Bryant Park Holiday Shops",
          "kind": "flexible",
          "start": "2026-12-25T12:15-05:00",
          "end": "2026-12-25T13:00-05:00",
          "address": "Bryant Park, W 42nd St & Sixth Ave, New York, NY 10018",
          "note": "Christmas Day shop hours are noon–5 p.m. Use the indoor lunch route if the weather stays wet.",
          "source": "https://bryantpark.org/",
          "guide": {
            "hours": "Christmas Day, noon–5 p.m., per Bryant Park’s December 24 notice.",
            "cost": "Free to browse. Food and gifts cost extra.",
            "entry": "West 42nd Street and Sixth Avenue. Kiosks line the park paths around the rink.",
            "steps": [
              "Take a short loop past the rink and fountain rather than trying to visit every stall.",
              "If paths and the queues are moving well, leave by about 1 p.m. for Rockefeller Center.",
              "Go to The Lodge for a snack only if you skipped the earlier stop."
            ],
            "headsUp": "The market is outdoors. Check the park’s page before you go for weather closures.",
            "checked": "2026-12-24",
            "links": [
              {
                "label": "Bryant Park day-of notice",
                "url": "https://bryantpark.org/"
              }
            ]
          },
          "leg": {
            "mode": "inside",
            "time": "2–5 min on site",
            "note": "From The Lodge, follow the park path around the rink to the surrounding kiosks."
          }
        },
        {
          "id": "rock-center-tree",
          "title": "Rockefeller Center Christmas tree",
          "kind": "flexible",
          "start": "2026-12-25T13:30-05:00",
          "end": "2026-12-25T14:00-05:00",
          "address": "Rockefeller Plaza, W 49th–50th St between Fifth and Sixth Aves, New York, NY 10111",
          "note": "Rockefeller Center says the tree stays lit all Christmas Day. Street-level viewing is free. Leave about 15 minutes from Bryant Park, plus time for crowds. Move this stop later if the weather calls for it.",
          "source": "https://www.rockefellercenter.com/holidays/rockefeller-center-christmas-tree/",
          "guide": {
            "hours": "The tree is illuminated all day on December 25.",
            "cost": "Free from the street.",
            "entry": "Rockefeller Plaza between West 49th and 50th Streets, between Fifth and Sixth Avenues.",
            "steps": [
              "Approach the plaza along West 50th Street. Follow any pedestrian routing in effect.",
              "Look into the plaza from a street-level viewpoint. Rink and observation-deck tickets are separate.",
              "If the crowd is dense, look from a less crowded street-level angle or return later if conditions improve."
            ],
            "headsUp": "Use the posted route around any barricades. The all-day lighting gives you flexibility.",
            "checked": "2026-12-24",
            "links": [
              {
                "label": "Rockefeller Center holiday hours",
                "url": "https://www.rockefellercenter.com/holidays/rockefeller-center-christmas-tree/"
              }
            ]
          },
          "leg": {
            "mode": "walking",
            "time": "15–25 min with crowds",
            "note": "Walk north along Fifth or Sixth Avenue to West 50th Street. Follow posted Christmas pedestrian routing into the plaza."
          }
        }
      ],
      "indoor": {
        "note": "Grand Central, a table indoors near Rockefeller Center, and the optional 4 p.m. Radio City show. Check seats before committing. There are short street walks between venues.",
        "stops": [
          {
            "id": "grand-central",
            "title": "Grand Central Main Concourse",
            "kind": "flexible",
            "start": "2026-12-25T10:45-05:00",
            "end": "2026-12-25T11:30-05:00",
            "address": "Grand Central Terminal, 89 E 42nd St, New York, NY 10017",
            "note": "Start indoors with the Main Concourse ceiling and information-booth clock. The terminal is open daily 5:15 a.m.–2 a.m. Shops and restaurants set their own holiday hours.",
            "source": "https://grandcentralterminal.com/visit/",
            "guide": {
              "hours": "Daily, 5:15 a.m.–2 a.m.",
              "cost": "Free to enter.",
              "entry": "89 E 42nd St at Park Avenue. From the station, follow signs for Main Concourse.",
              "steps": [
                "Go to the center of the Main Concourse for the information-booth clock and a clear look at the ceiling.",
                "Walk up to a balcony for the overview, or stay at floor level and circle the concourse.",
                "If you have time, follow Dining Concourse signs downstairs. The vaulted passage by the Oyster Bar is the Whispering Gallery."
              ],
              "headsUp": "Grand Central’s 2026 Holiday Fair ended December 24. The terminal stays open, but retail and dining hours vary.",
              "checked": "2026-12-24",
              "links": [
                {
                  "label": "Terminal hours and transit",
                  "url": "https://grandcentralterminal.com/visit/"
                },
                {
                  "label": "Terminal map",
                  "url": "https://grandcentralterminal.com/terminal-map/"
                }
              ]
            }
          },
          {
            "id": "bar-rocco",
            "title": "Christmas lunch at Bar Rocco",
            "kind": "flexible",
            "start": "2026-12-25T12:15-05:00",
            "end": "2026-12-25T13:40-05:00",
            "address": "Bar Rocco, 32 W 48th St, 2nd floor, New York, NY 10036",
            "note": "Call or check reservations before you leave Grand Central.",
            "guide": {
              "hours": "December 25 event runs 11:30 a.m.–9:30 p.m.",
              "cost": "Paid restaurant meal. Check the menu for current prices.",
              "entry": "32 W 48th St. Enter the Kimpton Era Hotel and go to the second floor.",
              "steps": [
                "Check table availability before leaving Grand Central.",
                "Take the hotel elevator to the restaurant level.",
                "If a table is unavailable, use the Grand Central dining directory to find a confirmed open alternative."
              ],
              "headsUp": "The suggested lunch slot depends on available tables.",
              "checked": "2026-12-24",
              "links": [
                {
                  "label": "Christmas service and reservations",
                  "url": "https://www.barroccony.com/event/christmas-day/"
                },
                {
                  "label": "Grand Central dining and hours",
                  "url": "https://grandcentralterminal.com/visit/"
                }
              ]
            },
            "leg": {
              "mode": "walking",
              "time": "15–25 min",
              "note": "Use East 42nd Street and Fifth Avenue to reach West 48th Street. Enter the hotel at 32 W 48th."
            },
            "source": "https://www.barroccony.com/event/christmas-day/"
          },
          {
            "id": "radio-city",
            "title": "Optional Radio City Christmas Spectacular",
            "kind": "flexible",
            "start": "2026-12-25T16:00-05:00",
            "end": "2026-12-25T17:30-05:00",
            "address": "Radio City Music Hall, 1260 Avenue of the Americas, New York, NY 10020",
            "note": "Arrive by 3 p.m. if you have a ticket.",
            "guide": {
              "hours": "The official calendar lists 4 p.m. Friday, Dec 25. The show runs 90 minutes.",
              "cost": "Paid ticket. Price and availability depend on the selected performance.",
              "entry": "Radio City Music Hall, 1260 Avenue of the Americas. Entrances are on West 50th and 51st Streets between Fifth and Sixth Avenues.",
              "steps": [
                "Select the 4 p.m. show in the official calendar and check whether seats are available.",
                "Open the mobile ticket ahead of time and have it ready for entry.",
                "Aim to arrive by 3 p.m. for admission and security. Skip this optional stop if you don’t have a ticket."
              ],
              "headsUp": "If conditions deteriorate, check the venue’s update before traveling.",
              "checked": "2026-12-24",
              "links": [
                {
                  "label": "Official Rockettes calendar",
                  "url": "https://www.rockettes.com/christmas/calendar/"
                },
                {
                  "label": "Arrival and access instructions",
                  "url": "https://www.rockettes.com/christmas/plan-your-visit/"
                }
              ]
            },
            "leg": {
              "mode": "walking",
              "time": "5–10 min",
              "note": "From West 48th Street, head toward Sixth Avenue and north to the Radio City entrances around West 50th and 51st Streets."
            },
            "source": "https://www.rockettes.com/christmas/calendar/"
          }
        ]
      }
    },
    {
      "id": "met-and-central-park",
      "date": "2026-12-26",
      "zone": "America/New_York",
      "place": "Upper East Side and Central Park",
      "title": "The Met and Central Park",
      "note": "Enter The Met near opening. Follow a simple gallery route before lunch. After lunch, choose Bethesda Terrace or switch to a full museum afternoon if the paths are slick.",
      "links": [
        {
          "label": "Met holiday hours",
          "url": "https://www.metmuseum.org/press-releases/holidays-2026"
        },
        {
          "label": "Central Park closures",
          "url": "https://www.centralparknyc.org/alerts"
        }
      ],
      "stops": [
        {
          "id": "the-met",
          "title": "The Met and Temple of Dendur",
          "kind": "flexible",
          "start": "2026-12-26T10:00-05:00",
          "end": "2026-12-26T11:25-05:00",
          "address": "The Met Fifth Avenue, 1000 Fifth Ave, New York, NY 10028",
          "note": "Great Hall admissions, then Gallery 131 on Floor 1.",
          "source": "https://www.metmuseum.org/plan-your-visit",
          "guide": {
            "hours": "Saturday, 10 a.m.–9 p.m. Closed on Christmas Day.",
            "cost": "Adults $30 general admission. Pay what you wish for NY State residents and NY, NJ and CT students with eligible ID.",
            "entry": "1000 Fifth Ave at 82nd Street. Step-free access via Fifth Avenue at 81st Street or the garage entrance at 80th Street.",
            "steps": [
              "Start in the Great Hall and handle admission first. Keep proof handy if using suggested admission.",
              "Find the Temple of Dendur in Gallery 131 on Floor 1. Allow 30–45 minutes in the Egyptian collection.",
              "Choose one extra gallery nearby, then head toward Medieval Sculpture Hall for the next stop."
            ],
            "headsUp": "Suggested gallery order is flexible if a room is crowded. Carry a small bag to simplify entry.",
            "checked": "2026-12-24",
            "links": [
              {
                "label": "The Met hours, admission and ID rules",
                "url": "https://www.metmuseum.org/plan-your-visit"
              },
              {
                "label": "Step-free entrances and accessibility",
                "url": "https://www.metmuseum.org/visit-guides/accessibility"
              },
              {
                "label": "Temple of Dendur, Gallery 131",
                "url": "https://www.metmuseum.org/art/collection/search/547802"
              }
            ]
          }
        },
        {
          "id": "met-holiday-tree",
          "title": "The Met’s holiday tree and crèche",
          "kind": "flexible",
          "start": "2026-12-26T11:40-05:00",
          "end": "2026-12-26T12:20-05:00",
          "address": "Gallery 305, The Met Fifth Avenue, 1000 Fifth Ave, New York, NY 10028",
          "note": "Medieval Sculpture Hall, Gallery 305.",
          "guide": {
            "hours": "On view through January 6, 2027. Saturday museum hours are 10 a.m.–9 p.m.",
            "cost": "Included with Met admission.",
            "entry": "Medieval Sculpture Hall, Gallery 305, at The Met Fifth Avenue.",
            "steps": [
              "Ask for Gallery 305 if you aren’t sure which hall you’re in.",
              "Walk around the tree to see the Neapolitan figures around its base and the carved angels overhead.",
              "If this room is crowded, revisit it after lunch instead of waiting in one spot."
            ],
            "headsUp": "The museum’s Fifth Avenue and Cloisters sites have separate exhibits. This stop is on Fifth Avenue.",
            "checked": "2026-12-24",
            "links": [
              {
                "label": "2026 Met holiday display",
                "url": "https://www.metmuseum.org/press-releases/holidays-2026"
              }
            ]
          },
          "leg": {
            "mode": "inside",
            "time": "10–15 min inside",
            "note": "From Gallery 131, use the floor map or staff directions to Gallery 305 on Floor 1."
          },
          "source": "https://www.metmuseum.org/press-releases/holidays-2026"
        },
        {
          "id": "met-eatery",
          "title": "Lunch at The Met Eatery",
          "kind": "flexible",
          "start": "2026-12-26T12:45-05:00",
          "end": "2026-12-26T13:35-05:00",
          "address": "The Eatery, ground floor, The Met Fifth Avenue, 1000 Fifth Ave, New York, NY 10028",
          "note": "Eat inside the museum before heading into the park. The Met lists casual lunch options such as sandwiches, salads and pizza. No neighborhood detour required.",
          "source": "https://www.metmuseum.org/plan-your-visit/dining",
          "guide": {
            "hours": "Saturday and Sunday, 11 a.m.–4 p.m.; official listing includes exceptions on other dates.",
            "cost": "Pay per item.",
            "entry": "Ground floor of the Robert Lehman Collection Galleries inside The Met.",
            "steps": [
              "Follow signs to the Robert Lehman Collection or ask staff for The Eatery.",
              "Choose casual food such as sandwiches, pizza, or salad.",
              "Give the line extra time, then decide whether to stay indoors or head into the park."
            ],
            "headsUp": "The café can be busy around lunch. The museum also lists other café options.",
            "checked": "2026-12-24",
            "links": [
              {
                "label": "Met dining, hours, and indoor map",
                "url": "https://www.metmuseum.org/plan-your-visit/dining"
              }
            ]
          },
          "leg": {
            "mode": "inside",
            "time": "10–15 min inside",
            "note": "From Gallery 305, follow museum signs toward the Robert Lehman Collection and go down to the ground floor."
          }
        },
        {
          "id": "bethesda-terrace",
          "title": "Bethesda Terrace and the Mall",
          "kind": "flexible",
          "start": "2026-12-26T14:10-05:00",
          "end": "2026-12-26T15:20-05:00",
          "address": "Bethesda Terrace, mid-park at 72nd St, Central Park, New York, NY",
          "note": "Allow about 20–30 minutes from the museum to the terrace via the east side of the park. The terrace remains open during fountain restoration. Continue south through the Mall if the paths are in good shape.",
          "source": "https://www.centralparknyc.org/locations/bethesda-terrace",
          "guide": {
            "hours": "Central Park is open 6 a.m.–1 a.m. The terrace remains open during fountain restoration.",
            "cost": "Free public park.",
            "entry": "Bethesda Terrace is mid-park at 72nd Street. Approach the upper terrace from the 72nd Street cross-park path.",
            "steps": [
              "Start on the upper level for a view of the Lake.",
              "If access and footing are comfortable, walk down toward the lower terrace.",
              "Follow the Mall south toward 66th Street. Exit toward Fifth Avenue or use live transit for your return."
            ],
            "headsUp": "The fountain is off and enclosed for restoration. Use the upper level for a simpler stop if paths are slick.",
            "checked": "2026-12-24",
            "links": [
              {
                "label": "Bethesda Terrace restoration notice",
                "url": "https://www.centralparknyc.org/locations/bethesda-terrace"
              },
              {
                "label": "The Mall",
                "url": "https://www.centralparknyc.org/locations/the-mall-literary-walk"
              },
              {
                "label": "Current Central Park closures",
                "url": "https://www.centralparknyc.org/alerts"
              }
            ]
          },
          "leg": {
            "mode": "walking",
            "time": "20–30 min",
            "note": "Exit on Fifth Avenue, go south toward East 72nd Street on the sidewalk if paths are slick, then head into the park toward the Terrace."
          }
        }
      ],
      "indoor": {
        "note": "Stay inside The Met for the afternoon. The same admission covers the holiday tree, the morning galleries, and your afternoon gallery choice.",
        "stops": [
          {
            "id": "the-met",
            "title": "The Met and Temple of Dendur",
            "kind": "flexible",
            "start": "2026-12-26T10:00-05:00",
            "end": "2026-12-26T11:25-05:00",
            "address": "The Met Fifth Avenue, 1000 Fifth Ave, New York, NY 10028",
            "note": "Great Hall admissions, then Gallery 131 on Floor 1.",
            "source": "https://www.metmuseum.org/plan-your-visit",
            "guide": {
              "hours": "Saturday, 10 a.m.–9 p.m. Closed on Christmas Day.",
              "cost": "Adults $30 general admission. Pay what you wish for NY State residents and NY, NJ and CT students with eligible ID.",
              "entry": "1000 Fifth Ave at 82nd Street. Step-free access via Fifth Avenue at 81st Street or the garage entrance at 80th Street.",
              "steps": [
                "Start in the Great Hall and handle admission first. Keep proof handy if using suggested admission.",
                "Find the Temple of Dendur in Gallery 131 on Floor 1. Allow 30–45 minutes in the Egyptian collection.",
                "Choose one extra gallery nearby, then head toward Medieval Sculpture Hall for the next stop."
              ],
              "headsUp": "Suggested gallery order is flexible if a room is crowded. Carry a small bag to simplify entry.",
              "checked": "2026-12-24",
              "links": [
                {
                  "label": "The Met hours, admission and ID rules",
                  "url": "https://www.metmuseum.org/plan-your-visit"
                },
                {
                  "label": "Step-free entrances and accessibility",
                  "url": "https://www.metmuseum.org/visit-guides/accessibility"
                },
                {
                  "label": "Temple of Dendur, Gallery 131",
                  "url": "https://www.metmuseum.org/art/collection/search/547802"
                }
              ]
            }
          },
          {
            "id": "met-holiday-tree",
            "title": "The Met’s holiday tree and crèche",
            "kind": "flexible",
            "start": "2026-12-26T11:40-05:00",
            "end": "2026-12-26T12:20-05:00",
            "address": "Gallery 305, The Met Fifth Avenue, 1000 Fifth Ave, New York, NY 10028",
            "note": "Medieval Sculpture Hall, Gallery 305.",
            "guide": {
              "hours": "On view through January 6, 2027. Saturday museum hours are 10 a.m.–9 p.m.",
              "cost": "Included with Met admission.",
              "entry": "Medieval Sculpture Hall, Gallery 305, at The Met Fifth Avenue.",
              "steps": [
                "Ask for Gallery 305 if you aren’t sure which hall you’re in.",
                "Walk around the tree to see the Neapolitan figures around its base and the carved angels overhead.",
                "If this room is crowded, revisit it after lunch instead of waiting in one spot."
              ],
              "headsUp": "The museum’s Fifth Avenue and Cloisters sites have separate exhibits. This stop is on Fifth Avenue.",
              "checked": "2026-12-24",
              "links": [
                {
                  "label": "2026 Met holiday display",
                  "url": "https://www.metmuseum.org/press-releases/holidays-2026"
                }
              ]
            },
            "leg": {
              "mode": "inside",
              "time": "10–15 min inside",
              "note": "From Gallery 131, use the floor map or staff directions to Gallery 305 on Floor 1."
            },
            "source": "https://www.metmuseum.org/press-releases/holidays-2026"
          },
          {
            "id": "met-eatery",
            "title": "Lunch at The Met Eatery",
            "kind": "flexible",
            "start": "2026-12-26T12:45-05:00",
            "end": "2026-12-26T13:35-05:00",
            "address": "The Eatery, ground floor, The Met Fifth Avenue, 1000 Fifth Ave, New York, NY 10028",
            "note": "Eat inside the museum before heading into the park. The Met lists casual lunch options such as sandwiches, salads and pizza. No neighborhood detour required.",
            "source": "https://www.metmuseum.org/plan-your-visit/dining",
            "guide": {
              "hours": "Saturday and Sunday, 11 a.m.–4 p.m.; official listing includes exceptions on other dates.",
              "cost": "Pay per item.",
              "entry": "Ground floor of the Robert Lehman Collection Galleries inside The Met.",
              "steps": [
                "Follow signs to the Robert Lehman Collection or ask staff for The Eatery.",
                "Choose casual food such as sandwiches, pizza, or salad.",
                "Give the line extra time, then decide whether to stay indoors or head into the park."
              ],
              "headsUp": "The café can be busy around lunch. The museum also lists other café options.",
              "checked": "2026-12-24",
              "links": [
                {
                  "label": "Met dining, hours, and indoor map",
                  "url": "https://www.metmuseum.org/plan-your-visit/dining"
                }
              ]
            },
            "leg": {
              "mode": "inside",
              "time": "10–15 min inside",
              "note": "From Gallery 305, follow museum signs toward the Robert Lehman Collection and go down to the ground floor."
            }
          },
          {
            "id": "met-afternoon",
            "title": "More time at The Met",
            "kind": "flexible",
            "start": "2026-12-26T14:05-05:00",
            "end": "2026-12-26T15:40-05:00",
            "address": "The Met Fifth Avenue, 1000 Fifth Ave, New York, NY 10028",
            "note": "Pick one area for the afternoon and give yourself a seated break.",
            "guide": {
              "hours": "Saturday, 10 a.m.–9 p.m.",
              "cost": "Included with the day’s Met admission.",
              "entry": "Remain inside The Met and use the museum map or ask staff for the American Wing.",
              "steps": [
                "Pick a second museum area for the afternoon. The American Wing is a good contrast after Egyptian and medieval art.",
                "Use the café or lobby as a meeting point if you split up.",
                "Leave when you’re ready; the indoor route has no other timed stop."
              ],
              "headsUp": "Allow time for the exit and return transit if you stay beyond daylight.",
              "checked": "2026-12-24",
              "links": [
                {
                  "label": "Met visitor information and museum maps",
                  "url": "https://www.metmuseum.org/plan-your-visit"
                }
              ]
            },
            "leg": {
              "mode": "inside",
              "time": "5–15 min inside",
              "note": "From the ground-floor Eatery, take a nearby lift or stair back to the main galleries."
            },
            "source": "https://www.metmuseum.org/plan-your-visit"
          }
        ]
      }
    },
    {
      "id": "harbor-and-dumbo",
      "date": "2026-12-27",
      "zone": "America/New_York",
      "place": "Lower Manhattan and DUMBO",
      "title": "New York Harbor and DUMBO",
      "note": "Aim for the 10:30 ferry, with time for the return queue. Plan to reach Pier 1 before the 4:35 p.m. sunset. In poor weather, the indoor route stays around the World Trade Center.",
      "links": [
        {
          "label": "NYC ferry timetable",
          "url": "https://www.nyc.gov/html/dot/html/ferrybus/siferryschedule.shtml"
        },
        {
          "label": "MTA service status",
          "url": "https://www.mta.info/alerts"
        },
        {
          "label": "Brooklyn sunset times",
          "url": "https://www.timeanddate.com/sun/usa/brooklyn?month=12&year=2026"
        }
      ],
      "stops": [
        {
          "id": "staten-island-ferry",
          "title": "Staten Island Ferry round trip",
          "kind": "flexible",
          "start": "2026-12-27T10:30-05:00",
          "end": "2026-12-27T12:10-05:00",
          "address": "Whitehall Ferry Terminal, 4 South St, New York, NY 10004",
          "note": "Reach Whitehall by 10:15. Allow time to get off and rejoin the return queue.",
          "source": "https://www.nyc.gov/html/dot/html/ferrybus/siferryschedule.shtml",
          "guide": {
            "hours": "Sunday, every 30 minutes; target 10:30 a.m. from Whitehall. The crossing takes about 25 minutes.",
            "cost": "Free. No ticket needed.",
            "entry": "Whitehall Terminal, 4 South St in Lower Manhattan. Follow Staten Island Ferry signs from street level.",
            "steps": [
              "Reach Whitehall around 10:15 a.m., then take the 10:30 a.m. boat to St. George.",
              "For Statue of Liberty views, try the right side outbound if conditions and crowding allow.",
              "Get off at St. George and rejoin the Manhattan boarding queue. If you miss 11 a.m., the next scheduled boat is 11:30 a.m., arriving about 11:55."
            ],
            "headsUp": "This is the Staten Island Ferry. It passes the harbor sights without stopping at Liberty Island.",
            "checked": "2026-12-24",
            "links": [
              {
                "label": "NYC DOT Friday and weekend schedules",
                "url": "https://www.nyc.gov/html/dot/html/ferrybus/siferryschedule.shtml"
              },
              {
                "label": "Disembarking and boarding rules",
                "url": "https://siferry.com/faqs-trip-tips/"
              }
            ]
          }
        },
        {
          "id": "memorial-plaza",
          "title": "9/11 Memorial plaza",
          "kind": "flexible",
          "start": "2026-12-27T12:30-05:00",
          "end": "2026-12-27T12:55-05:00",
          "address": "9/11 Memorial, 180 Greenwich St, New York, NY 10007",
          "note": "The outdoor memorial is free and open 8 a.m.–8 p.m. Allow a quiet stop at the pools. Museum admission is separate.",
          "source": "https://www.911memorial.org/visit",
          "guide": {
            "hours": "Outdoor plaza 8 a.m.–8 p.m. daily.",
            "cost": "Free for the outdoor plaza.",
            "entry": "180 Greenwich St. The memorial pools are outside on the World Trade Center campus.",
            "steps": [
              "Start with one pool and read the names at the parapet.",
              "Cross the plaza to the other pool if the weather is comfortable.",
              "Leave time to walk toward City Hall for the bridge entrance."
            ],
            "headsUp": "The museum is a separate timed visit. Switch to the indoor route if you want to include it.",
            "checked": "2026-12-24",
            "links": [
              {
                "label": "Memorial and museum visitor information",
                "url": "https://www.911memorial.org/visit"
              }
            ]
          },
          "leg": {
            "mode": "walking",
            "time": "15–20 min",
            "note": "From Whitehall, head north on Broadway past Bowling Green. Turn toward Greenwich Street at the World Trade Center campus."
          }
        },
        {
          "id": "brooklyn-bridge",
          "title": "Cross to DUMBO",
          "kind": "flexible",
          "start": "2026-12-27T13:15-05:00",
          "end": "2026-12-27T14:10-05:00",
          "address": "Brooklyn Bridge Pedestrian Walkway, Centre St at City Hall Park, New York, NY 10007",
          "note": "The Manhattan pedestrian entrance is on Centre Street near Brooklyn Bridge–City Hall. Allow 35–55 minutes for the walk and photos. If wind or rain picks up, check MTA for a subway route toward High Street or York Street instead.",
          "source": "https://brooklynbridgepark.org/places-to-see/brooklyn-bridge/",
          "guide": {
            "hours": "The visit is planned for daylight. Check current conditions before walking.",
            "cost": "Free to walk. MTA subway alternative: $3 base fare for most riders.",
            "entry": "Manhattan pedestrian access is on Centre Street near Brooklyn Bridge–City Hall.",
            "steps": [
              "Follow the pedestrian walkway signs at Centre Street. Stay on the pedestrian deck.",
              "Budget 35–55 minutes for crossing and stops for photos.",
              "On the Brooklyn side, the Prospect Street stairs lead toward DUMBO. For a route without that staircase, continue to the Tillary Street and Boerum Place entrance and allow more walking time."
            ],
            "headsUp": "The deck is exposed. If you switch to transit, confirm the day’s service and elevator availability before picking a station.",
            "checked": "2026-12-24",
            "links": [
              {
                "label": "Pedestrian entrances on both sides",
                "url": "https://brooklynbridgepark.org/places-to-see/brooklyn-bridge/"
              },
              {
                "label": "Live and planned MTA service",
                "url": "https://www.mta.info/alerts"
              }
            ]
          },
          "endAddress": "Washington St and Prospect St, Brooklyn, NY 11201",
          "leg": {
            "mode": "walking",
            "time": "15–20 min to the ramp",
            "note": "From the memorial, walk toward Broadway and City Hall Park, then find the Centre Street pedestrian entrance."
          }
        },
        {
          "id": "time-out-market",
          "title": "Late lunch at Time Out Market",
          "kind": "flexible",
          "start": "2026-12-27T14:20-05:00",
          "end": "2026-12-27T15:15-05:00",
          "address": "Time Out Market New York, 55 Water St, Brooklyn, NY 11201",
          "note": "Choose a vendor indoors at Empire Stores. The market posts Sunday hours of 8 a.m.–10 p.m. Individual kitchens can keep different hours.",
          "source": "https://www.timeout.com/time-out-market-new-york",
          "guide": {
            "hours": "Sunday market hours are 8 a.m.–10 p.m. Individual kitchen hours vary.",
            "cost": "Pay per item at the vendors.",
            "entry": "55 Water St inside Empire Stores. Enter from Water Street, Old Dock Street, or the waterfront-side lobby.",
            "steps": [
              "Use the ground-floor hall for a warm lunch and rest.",
              "Check the vendor menus before joining a queue. If you’re a group, split up and pick a meeting table.",
              "Exit toward the waterfront for Jane’s Carousel."
            ],
            "headsUp": "The holiday tasting event is optional. You can buy ordinary food from vendors.",
            "checked": "2026-12-24",
            "links": [
              {
                "label": "Time Out Market hours and vendors",
                "url": "https://www.timeout.com/time-out-market-new-york"
              },
              {
                "label": "All market entrances",
                "url": "https://www.timeout.com/time-out-market-new-york/how-to-get-here"
              }
            ]
          },
          "leg": {
            "mode": "walking",
            "time": "8–12 min from Prospect St",
            "note": "Head downhill on Washington Street to Water Street, then west to Empire Stores. Add time if you used the Tillary Street ramp."
          }
        },
        {
          "id": "janes-carousel",
          "title": "Optional ride at Jane’s Carousel",
          "kind": "flexible",
          "start": "2026-12-27T15:20-05:00",
          "end": "2026-12-27T15:35-05:00",
          "address": "Jane’s Carousel, Empire Fulton Ferry, Brooklyn Bridge Park, Brooklyn, NY 11201",
          "note": "Sunday hours and $4 rides verified. Skip the queue if daylight is short.",
          "guide": {
            "hours": "Sunday, December 27, 11 a.m.–5:50 p.m., under the fall schedule.",
            "cost": "$4 per ride.",
            "entry": "Glass pavilion in the Empire Fulton Ferry section of Brooklyn Bridge Park, near the Brooklyn Bridge.",
            "steps": [
              "Follow the waterfront past Empire Stores toward the glass pavilion.",
              "Check the on-site line before committing. If you’re short on daylight, look from outside and go to Pier 1.",
              "Continue south toward Fulton Ferry Landing."
            ],
            "headsUp": "Park and carousel operations can be affected by weather.",
            "checked": "2026-12-24",
            "links": [
              {
                "label": "Carousel season hours and ticket price",
                "url": "https://janescarousel.com/hours/"
              },
              {
                "label": "Pavilion location in the park",
                "url": "https://brooklynbridgepark.org/places-to-see/janes-carousel/"
              }
            ]
          },
          "leg": {
            "mode": "walking",
            "time": "3–6 min",
            "note": "Exit Empire Stores toward the water and follow the path toward the glass pavilion."
          },
          "source": "https://janescarousel.com/hours/"
        },
        {
          "id": "pier-one",
          "title": "Skyline views at Pier 1",
          "kind": "flexible",
          "start": "2026-12-27T15:50-05:00",
          "end": "2026-12-27T16:40-05:00",
          "address": "Brooklyn Bridge Park Pier 1 entrance, 1 Water St, Brooklyn, NY 11201",
          "note": "Walk to the Pier 1 promenade for views across the East River. Get there before 4:35 p.m. for daylight, weather permitting.",
          "source": "https://brooklynbridgepark.org/places-to-see/pier-1/",
          "guide": {
            "hours": "Park hours 6 a.m.–1 a.m. Sunset on December 27 is about 4:35 p.m.",
            "cost": "Free public park.",
            "entry": "Enter near 1 Water St at Old Fulton Street, or stay along the waterfront from the carousel.",
            "steps": [
              "Go to the Pier 1 waterfront promenade for the Lower Manhattan view.",
              "Try for a 3:50 p.m. arrival to allow time before daylight fades.",
              "If it’s too windy, warm up back at Empire Stores and use the MTA planner for your trip home."
            ],
            "headsUp": "Pier 1 is exposed. Give yourself a shorter stop if visibility is poor.",
            "checked": "2026-12-24",
            "links": [
              {
                "label": "Pier 1 access and facilities",
                "url": "https://brooklynbridgepark.org/places-to-see/pier-1/"
              },
              {
                "label": "December 27 sunset in Brooklyn",
                "url": "https://www.timeanddate.com/sun/usa/brooklyn?month=12&year=2026"
              }
            ]
          },
          "leg": {
            "mode": "walking",
            "time": "8–12 min",
            "note": "From the carousel, use the waterfront path south toward Fulton Ferry Landing and the Pier 1 entrance."
          }
        }
      ],
      "indoor": {
        "note": "A compact Lower Manhattan route with the Oculus, lunch indoors, and a timed museum visit. Skip the ferry and bridge. Check museum ticket availability first.",
        "stops": [
          {
            "id": "oculus",
            "title": "The Oculus concourse",
            "kind": "flexible",
            "start": "2026-12-27T11:00-05:00",
            "end": "2026-12-27T11:45-05:00",
            "address": "Oculus, World Trade Center, 50 Church St, New York, NY 10007",
            "note": "Use the WTC concourse for a sheltered start.",
            "guide": {
              "hours": "Retail posts Sunday hours starting at 11 a.m.; shop hours vary.",
              "cost": "Free to walk through the public concourse.",
              "entry": "Oculus, World Trade Center. Use the Church Street entrance or follow the WTC transit signs underground.",
              "steps": [
                "Start on the main level for the ribbed atrium.",
                "Use the lower concourse if you want to stay out of the weather while moving across the complex.",
                "Follow signs toward 4 World Trade Center and Liberty Street for lunch."
              ],
              "headsUp": "The World Trade Center transit complex has multiple entrances. Check the MTA for planned changes.",
              "checked": "2026-12-24",
              "links": [
                {
                  "label": "WTC entrances and transit",
                  "url": "https://wtc.com/getting-here/"
                },
                {
                  "label": "Oculus shops and dining",
                  "url": "https://wtc.com/things-to-do/westfield-shops-and-dining-at-the-oculus/"
                }
              ]
            },
            "source": "https://wtc.com/getting-here/"
          },
          {
            "id": "eataly-downtown",
            "title": "Lunch at Eataly Downtown",
            "kind": "flexible",
            "start": "2026-12-27T12:00-05:00",
            "end": "2026-12-27T13:15-05:00",
            "address": "Eataly Downtown, 101 Liberty St, Floor 3, New York, NY 10007",
            "note": "Choose a food counter or check for a restaurant table.",
            "guide": {
              "hours": "Sunday marketplace hours, 7 a.m.–11 p.m.; on-site restaurants set their own hours.",
              "cost": "Pay per item or order from a restaurant menu.",
              "entry": "4 World Trade Center, 101 Liberty St, Floor 3.",
              "steps": [
                "Follow signs to Eataly on the third floor.",
                "Choose a counter for a shorter lunch or check seating at one of the restaurants.",
                "Leave enough time to reach the museum’s security queue before your timed entry."
              ],
              "headsUp": "Check hours for the specific counter or restaurant you choose.",
              "checked": "2026-12-24",
              "links": [
                {
                  "label": "Eataly Downtown marketplace hours",
                  "url": "https://www.eataly.com/stores/nyc-downtown.html"
                },
                {
                  "label": "Floor and street address",
                  "url": "https://www.eataly.com/customer-service/contacts.html"
                }
              ]
            },
            "leg": {
              "mode": "inside",
              "time": "7–12 min via the WTC complex",
              "note": "Use the WTC concourse toward 4 World Trade Center and follow building signs for Eataly."
            },
            "source": "https://www.eataly.com/stores/nyc-downtown.html"
          },
          {
            "id": "memorial-museum",
            "title": "9/11 Memorial Museum",
            "kind": "flexible",
            "start": "2026-12-27T14:00-05:00",
            "end": "2026-12-27T15:45-05:00",
            "address": "9/11 Memorial Museum, 180 Greenwich St, New York, NY 10007",
            "note": "Target 2 p.m. Confirm a timed ticket before using this route.",
            "guide": {
              "hours": "Sunday, December 27, 9 a.m.–9 p.m. under extended holiday hours. Last admission is one hour before closing.",
              "cost": "Paid timed entry at the suggested time. Check current price and availability on the official ticket page.",
              "entry": "Museum pavilion, 180 Greenwich St, at the 9/11 Memorial.",
              "steps": [
                "Book a timed ticket in advance if you’re doing this route. The plan uses 2 p.m. as a target.",
                "From Eataly, enter the memorial campus and go to the museum entrance, allowing time for security.",
                "Spend roughly 90 minutes below ground. Take a break or step out if you need one."
              ],
              "headsUp": "Free outdoor plaza admission is separate. The museum’s regular New York Free Sundays program has a later window; verify availability for this date before relying on it.",
              "checked": "2026-12-24",
              "links": [
                {
                  "label": "Museum tickets and entry policy",
                  "url": "https://www.911memorial.org/visit/visit-museum-1"
                },
                {
                  "label": "Extended December hours",
                  "url": "https://www.911memorial.org/special-and-extended-hours"
                },
                {
                  "label": "New York Free Sundays information",
                  "url": "https://www.911memorial.org/visit/NYFS"
                }
              ]
            },
            "leg": {
              "mode": "walking",
              "time": "5–10 min plus security",
              "note": "Leave Eataly toward the memorial plaza and follow signs to the museum pavilion at 180 Greenwich."
            },
            "source": "https://www.911memorial.org/special-and-extended-hours"
          }
        ]
      }
    }
  ],
  "checks": [
    {
      "id": "weather-transit",
      "title": "Check Friday weather and holiday transit",
      "note": "Before going out, check the NYC travel advisory and the MTA for your specific line. Use the indoor route if conditions are poor. The MTA lists a $3 subway and local bus base fare for most riders; tap a contactless card or phone.",
      "links": [
        {
          "label": "NYC travel advisory",
          "url": "https://www.nyc.gov/site/em/about/press-releases/20261222_pr-NYCEM-Issues-TA-Ahead-Of-Heavy-Rain-And-Gusty-Winds.page"
        },
        {
          "label": "Manhattan forecast",
          "url": "https://beta.weather.gov/forecast/county/36061/"
        },
        {
          "label": "MTA service changes",
          "url": "https://www.mta.info/alerts"
        },
        {
          "label": "MTA fares",
          "url": "https://www.mta.info/fares-tolls"
        }
      ]
    },
    {
      "id": "christmas-dining",
      "title": "Decide on Christmas lunch or a show",
      "note": "The indoor route’s lunch and the optional 4 p.m. Rockettes show depend on availability. Book only the items you want.",
      "links": [
        {
          "label": "Bar Rocco Christmas reservations",
          "url": "https://www.barroccony.com/event/christmas-day/"
        },
        {
          "label": "Rockettes tickets",
          "url": "https://www.rockettes.com/christmas/calendar/"
        }
      ]
    },
    {
      "id": "met-id",
      "title": "Bring ID for The Met if eligible",
      "note": "Eligible NY State residents and NY, NJ and CT students can use pay-what-you-wish admission. Check the museum’s proof requirements or buy general admission.",
      "links": [
        {
          "label": "Met tickets and admission rules",
          "url": "https://www.metmuseum.org/plan-your-visit"
        }
      ]
    },
    {
      "id": "sunday-museum",
      "title": "Choose the Sunday route before buying a museum ticket",
      "note": "The Staten Island Ferry and outdoor memorial are free. Reserve a timed museum ticket if you choose the indoor route.",
      "links": [
        {
          "label": "Ferry timetable",
          "url": "https://www.nyc.gov/html/dot/html/ferrybus/siferryschedule.shtml"
        },
        {
          "label": "9/11 Museum tickets",
          "url": "https://www.911memorial.org/visit/visit-museum-1"
        }
      ]
    },
    {
      "id": "offline",
      "title": "Open Daymark online before leaving",
      "note": "Wait for Offline copy ready, then reload in airplane mode. Daymark keeps the itinerary, directions text, and stop guides offline. Open provider maps and booking links while you have service."
    }
  ]
};
