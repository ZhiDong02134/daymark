"use strict";
const itineraryPhotos={
  "grand-central": {
    path:"./assets/photos/grand-central.webp",width:768,height:734,
    caption:"Grand Central Main Concourse",
    alt:"People cross the concourse below the turquoise constellation ceiling and tall arched windows.",
    credit:"D. Benjamin Miller",
    source:"https://commons.wikimedia.org/wiki/File:Main_Concourse,_Grand_Central_Terminal,_August_30,_2024_-_001.jpg",
    license:"CC0 1.0",licenseUrl:"https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "temple-of-dendur": {
    path:"./assets/photos/temple-of-dendur.webp",width:768,height:512,
    caption:"The Temple of Dendur in Gallery 131 at The Met",
    alt:"The temple’s stone gateway and columns stand beside the gallery’s sloping glass wall.",
    credit:"颐园居",
    source:"https://commons.wikimedia.org/wiki/File:Dendur_Temple_in_Metropolitan_Museum_of_Art_20240523.jpg",
    license:"CC BY 4.0",licenseUrl:"https://creativecommons.org/licenses/by/4.0/"
  },
  "brooklyn-bridge": {
    path:"./assets/photos/brooklyn-bridge.webp",width:768,height:400,
    caption:"Brooklyn Bridge from Brooklyn Bridge Park",
    alt:"The bridge’s stone tower and cables span the East River in front of the Lower Manhattan skyline.",
    credit:"Jakub Hałun",
    source:"https://commons.wikimedia.org/wiki/File:Brooklyn_Bridge,_view_from_Brooklyn_Bridge_Park,_New_York_City,_20231002_0909_1574.jpg",
    license:"CC BY 4.0",licenseUrl:"https://creativecommons.org/licenses/by/4.0/"
  },
  "oculus": {
    path:"./assets/photos/oculus.webp",width:768,height:512,
    caption:"Inside the Oculus at the World Trade Center",
    alt:"A black-and-white view of the ribbed ceiling rising over the Oculus concourse and balconies.",
    credit:"Elijah Lubetkin",
    source:"https://commons.wikimedia.org/wiki/File:Oculus_World_Trade_Center-New_York_City.jpg",
    license:"CC0 1.0",licenseUrl:"https://creativecommons.org/publicdomain/zero/1.0/"
  }
};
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
      "shortTitle": "Midtown",
      "note": "Plan to finish dinner around 8:40 p.m. Start at Grand Central and save Rockefeller for after dark. The NYC travel advisory runs through Friday. Check the Manhattan forecast and sidewalks before going out. Use the indoor route if needed, and delay travel during severe conditions.",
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
            "photo": "grand-central",
            "hours": "Daily, 5:15 a.m.–2 a.m.",
            "cost": "Free to enter.",
            "entry": "89 E 42nd St at Park Avenue. From the station, follow signs for Main Concourse.",
            "steps": [
              "From East 42nd Street at Park Avenue, enter Grand Central Terminal and follow the Main Concourse signs to the four-faced clock at the information booth.",
              "Stand clear of the commuter flow and look up at the turquoise ceiling. Walk to a side balcony if you want a wide photo.",
              "Follow Dining Concourse signs downstairs. Stop at the tiled arches in front of the Oyster Bar for the Whispering Gallery.",
              "Go back to the main level. Exit to 42nd Street for Bryant Park, or stay inside until you’re ready to leave for indoor lunch."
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
            ],
            "prepare": "From Metro-North, follow Main Concourse signs. From the 4/5/6/7, follow Grand Central Terminal signs. The subway station and the Main Concourse are connected.",
            "backup": "If you need a seat or a snack, check the terminal listing for an open tenant before heading downstairs. The public concourse stays open if individual shops close."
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
              "From West 42nd Street, walk toward the rink. The Lodge is at the northeast corner of the rink deck.",
              "Find Café ’cito and order a hot chocolate if the line is short. Take it to the seating area under cover, which is open to the air.",
              "Be back by the rink rail at noon. Your next move is the shops around the rink, without leaving the park."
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
            ],
            "backup": "Skip the drink if the line runs past 12:05. Browse the market when it opens, or use the indoor route in sustained rain."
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
              "From The Lodge, walk the ring of kiosks around the rink. Start with a row of stalls on the Sixth Avenue side and come back via the fountain.",
              "Pick two or three stalls to browse, take a photo of the rink if the paths are clear, and use the rink rail as a meeting point if you split up.",
              "Be at the West 42nd Street edge by 1 p.m. Walk east to Fifth Avenue, then north for lunch on West 48th."
            ],
            "headsUp": "The market is outdoors. Check the park’s page before you go for weather closures.",
            "checked": "2026-12-24",
            "links": [
              {
                "label": "Bryant Park day-of notice",
                "url": "https://bryantpark.org/"
              }
            ],
            "backup": "If the market closes for weather, use the Christmas lunch reservation or the confirmed indoor alternative in its guide. Check the Bryant Park notice first."
          },
          "leg": {
            "mode": "inside",
            "time": "2–5 min on site",
            "note": "From The Lodge, follow the park path around the rink to the surrounding kiosks."
          }
        },
        {
          "id": "bar-rocco",
          "title": "Christmas lunch at Bar Rocco",
          "kind": "flexible",
          "start": "2026-12-25T13:30-05:00",
          "end": "2026-12-25T14:40-05:00",
          "address": "Bar Rocco, 32 W 48th St, 2nd floor, New York, NY 10036",
          "note": "Check for a table before leaving Grand Central or Bryant Park. Order à la carte or ask about the Christmas prime rib.",
          "guide": {
            "hours": "December 25 event runs 11:30 a.m.–9:30 p.m.",
            "cost": "Paid restaurant meal. Check the menu for current prices.",
            "entry": "32 W 48th St. Enter the Kimpton Era Hotel and go to the second floor.",
            "steps": [
              "Find the hotel entrance at 32 West 48th Street and take the elevator to the second floor.",
              "Give the host your reservation name. Ask whether the day’s prime rib is available, or use the à la carte menu for a lighter lunch.",
              "At the end of lunch, return through the same lobby to West 48th Street. Head for West 50th for Top of the Rock or Radio City."
            ],
            "headsUp": "The suggested lunch slot depends on available tables.",
            "checked": "2026-12-24",
            "links": [
              {
                "label": "Bar Rocco holiday service and booking",
                "url": "https://www.barroccony.com/event/christmas-day/"
              },
              {
                "label": "Amasa Christmas Day menu and booking",
                "url": "https://www.amasany.com/event/christmas-day-amasa/"
              }
            ],
            "prepare": "Check the event page for seats at your time and complete the booking if you want a table.",
            "backup": "Amasa at Rockefeller Center lists Christmas Day food service from 11 a.m. to 8:30 p.m. Check for a table through its holiday page before walking over."
          },
          "leg": {
            "mode": "walking",
            "time": "15–25 min",
            "note": "Exit Bryant Park on West 42nd, walk east to Fifth Avenue and turn north. Turn left at West 48th and look for number 32."
          },
          "source": "https://www.barroccony.com/event/christmas-day/"
        },
        {
          "id": "top-of-the-rock",
          "title": "Optional Top of the Rock skyline visit",
          "kind": "flexible",
          "start": "2026-12-25T15:15-05:00",
          "end": "2026-12-25T16:40-05:00",
          "address": "Top of the Rock entrance, 30 Rockefeller Plaza, W 50th St between Fifth and Sixth Aves, New York, NY",
          "note": "Aim for a 3:15 p.m. timed slot if visibility is good. You can skip this paid stop and start the Fifth Avenue walk early.",
          "guide": {
            "hours": "The official Christmas season schedule lists 8 a.m.–midnight on Dec 25, last entry 11:10 p.m.",
            "cost": "Paid timed admission. Check the ticket page for the time and package price.",
            "entry": "West 50th Street, between Fifth and Sixth Avenues. Follow the signs for the entrance listed on your ticket.",
            "prepare": "Check the forecast and the available 3:15 p.m. slots. Allow time for the walk, lines, security and elevators.",
            "steps": [
              "Enter from West 50th Street and show the QR code for your timed ticket.",
              "Start with the view from Floor 67. Use the indoor space or the Weather Room if it’s cold or windy.",
              "If the decks are open, go up to see Central Park to the north and the Empire State Building to the south.",
              "Leave by about 4:40 p.m. for the windows at Fifth Avenue and West 57th Street."
            ],
            "backup": "If clouds obscure the view or your slot sells out, skip the deck. Start the free windows walk at Fifth and 57th, or switch to the indoor route in poor weather.",
            "links": [
              {
                "label": "Christmas hours and timed tickets",
                "url": "https://www.rockefellercenter.com/holiday-top-of-the-rock/"
              },
              {
                "label": "Weather Room and entrance",
                "url": "https://www.rockefellercenter.com/tickets/top-of-the-rock-observation-deck/weather-room/"
              }
            ],
            "checked": "2026-12-24"
          },
          "leg": {
            "mode": "walking",
            "time": "8–12 min plus security",
            "note": "From 32 W 48th, head toward Rockefeller Plaza and use the West 50th Street entrance between Fifth and Sixth Avenues."
          }
        },
        {
          "id": "fifth-avenue-lights",
          "title": "Fifth Avenue windows and Saks lights",
          "kind": "flexible",
          "start": "2026-12-25T17:05-05:00",
          "end": "2026-12-25T18:05-05:00",
          "address": "Bergdorf Goodman, 754 Fifth Ave at W 58th St, New York, NY 10019",
          "note": "Walk the outdoor window route from Bergdorf to Saks. Aim for the 5:50 or 6 p.m. cycle at Saks.",
          "guide": {
            "hours": "Rockefeller Center lists the outdoor Saks show every 10 minutes from 5–11 p.m. through early January 2027.",
            "cost": "Free outdoor windows and lights.",
            "entry": "Start on the Fifth Avenue sidewalk by Bergdorf Goodman between West 57th and 58th. End near Channel Gardens at Fifth and West 50th.",
            "steps": [
              "Start at Bergdorf’s windows on Fifth Avenue between 57th and 58th. Pause outside rather than relying on store access.",
              "Walk south on Fifth. Look across at Tiffany near 57th, then check Cartier’s exterior near 52nd.",
              "Keep going to the Channel Gardens side of Fifth Avenue between 49th and 50th. Look east across the avenue to the Saks façade.",
              "Watch one cycle around 5:50 or 6 p.m. Then walk west through Channel Gardens toward the tree."
            ],
            "backup": "If a barricade changes access, follow posted pedestrian directions and watch from another open stretch of the west sidewalk. If the weather worsens, leave directly for dinner.",
            "links": [
              {
                "label": "Rockefeller Center windows route and show hours",
                "url": "https://www.rockefellercenter.com/magazine/best-of-nyc/how-to-see-nyc-holiday-lights-in-one-evening/"
              },
              {
                "label": "Fifth Avenue holiday displays",
                "url": "https://www.fifthavenue.nyc/fifth-avenue-holidays-2026"
              }
            ],
            "checked": "2026-12-24"
          },
          "leg": {
            "mode": "walking",
            "time": "15–20 min",
            "note": "From West 50th, walk east to Fifth Avenue, turn north and continue to West 57th Street. Cross only at open intersections."
          },
          "endAddress": "Channel Gardens, Fifth Ave between W 49th and W 50th St, New York, NY 10020"
        },
        {
          "id": "rock-center-tree",
          "title": "Rockefeller Center Christmas tree",
          "kind": "flexible",
          "start": "2026-12-25T18:15-05:00",
          "end": "2026-12-25T18:40-05:00",
          "address": "Rockefeller Plaza, W 49th–50th St between Fifth and Sixth Aves, New York, NY 10111",
          "note": "See the tree after dark from a free street-level spot, then leave enough time for your dinner table.",
          "source": "https://www.rockefellercenter.com/holidays/rockefeller-center-christmas-tree/",
          "guide": {
            "hours": "The tree is illuminated all day on December 25.",
            "cost": "Free from the street.",
            "entry": "Rockefeller Plaza between West 49th and 50th Streets, between Fifth and Sixth Avenues.",
            "steps": [
              "From the Fifth Avenue end of Channel Gardens, face west and follow the promenade toward the rink.",
              "Pause briefly at street level where you can see the full tree above the rink. Allow space for others to pass.",
              "If that route is full, approach via West 50th and use another open viewing angle. Leave the plaza for dinner by roughly 6:40 p.m."
            ],
            "headsUp": "Use the posted route around any barricades. The all-day lighting gives you flexibility.",
            "checked": "2026-12-24",
            "links": [
              {
                "label": "Rockefeller Center holiday hours",
                "url": "https://www.rockefellercenter.com/holidays/rockefeller-center-christmas-tree/"
              }
            ],
            "backup": "Christmas Day lighting is all day. If the crowd stalls or conditions deteriorate, leave for dinner and skip the photo."
          },
          "leg": {
            "mode": "inside",
            "time": "5–10 min on site",
            "note": "From Channel Gardens, walk west toward the rink and the tree. Follow the marked route if the gardens are busy."
          }
        },
        {
          "id": "boqueria-times-square",
          "title": "Christmas dinner at Boqueria Times Square",
          "kind": "flexible",
          "start": "2026-12-25T19:10-05:00",
          "end": "2026-12-25T20:40-05:00",
          "address": "Boqueria Times Square, 260 W 40th St, New York, NY 10018",
          "note": "Aim for a 7:10 p.m. table at the West 40th Street location. The restaurant closes at 9 p.m. on Christmas.",
          "guide": {
            "hours": "Christmas Day, regular opening until 9 p.m. The venue confirms the regular à la carte menu.",
            "cost": "Pay per dish. Check the menu and any reservation terms.",
            "entry": "260 West 40th Street, between Seventh and Eighth Avenues. Use the Times Square address.",
            "prepare": "Reserve the West 40th Street location for around 7:10 p.m. Check the confirmation for party size and arrival time.",
            "steps": [
              "Check in by your reservation time at 260 West 40th. Leave time for the holiday crowds from Rockefeller Center.",
              "Start with croquetas or patatas bravas. If sharing paella, order it when you order the first dishes so the kitchen can start it.",
              "Allow time for the check before the 9 p.m. closing. For the subway, use the Times Square–42 St or 42 St–Port Authority station entrance that serves your line."
            ],
            "backup": "If Boqueria has no tables, check Amasa at Rockefeller Center for an earlier opening before its 8:30 p.m. Christmas close. Confirm the new table before walking over.",
            "links": [
              {
                "label": "Boqueria Christmas hours, menu and booking",
                "url": "https://boqueriarestaurant.com/christmas-dinner-times-square/"
              },
              {
                "label": "Amasa Christmas service",
                "url": "https://www.amasany.com/event/christmas-day-amasa/"
              },
              {
                "label": "MTA service changes",
                "url": "https://www.mta.info/alerts"
              }
            ],
            "checked": "2026-12-24"
          },
          "leg": {
            "mode": "walking",
            "time": "20–30 min with crowds",
            "note": "Leave Rockefeller Plaza via a marked exit. Head to Sixth Avenue, walk south to West 40th, then turn west past Seventh Avenue."
          }
        }
      ],
      "indoor": {
        "note": "Grand Central, Christmas lunch, a 4 p.m. Rockettes show if you have seats, and a 7 p.m. dinner. Madame Tussauds offers an indoor alternative in the show’s guide. The route still has outdoor walks between buildings.",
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
              "photo": "grand-central",
              "hours": "Daily, 5:15 a.m.–2 a.m.",
              "cost": "Free to enter.",
              "entry": "89 E 42nd St at Park Avenue. From the station, follow signs for Main Concourse.",
              "steps": [
                "From East 42nd Street at Park Avenue, enter Grand Central Terminal and follow the Main Concourse signs to the four-faced clock at the information booth.",
                "Stand clear of the commuter flow and look up at the turquoise ceiling. Walk to a side balcony if you want a wide photo.",
                "Follow Dining Concourse signs downstairs. Stop at the tiled arches in front of the Oyster Bar for the Whispering Gallery.",
                "Go back to the main level. Exit to 42nd Street for Bryant Park, or stay inside until you’re ready to leave for indoor lunch."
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
              ],
              "prepare": "From Metro-North, follow Main Concourse signs. From the 4/5/6/7, follow Grand Central Terminal signs. The subway station and the Main Concourse are connected.",
              "backup": "If you need a seat or a snack, check the terminal listing for an open tenant before heading downstairs. The public concourse stays open if individual shops close."
            }
          },
          {
            "id": "bar-rocco",
            "title": "Christmas lunch at Bar Rocco",
            "kind": "flexible",
            "start": "2026-12-25T12:15-05:00",
            "end": "2026-12-25T13:40-05:00",
            "address": "Bar Rocco, 32 W 48th St, 2nd floor, New York, NY 10036",
            "note": "Check for a table before leaving Grand Central or Bryant Park. Order à la carte or ask about the Christmas prime rib.",
            "guide": {
              "hours": "December 25 event runs 11:30 a.m.–9:30 p.m.",
              "cost": "Paid restaurant meal. Check the menu for current prices.",
              "entry": "32 W 48th St. Enter the Kimpton Era Hotel and go to the second floor.",
              "steps": [
                "Find the hotel entrance at 32 West 48th Street and take the elevator to the second floor.",
                "Give the host your reservation name. Ask whether the day’s prime rib is available, or use the à la carte menu for a lighter lunch.",
                "At the end of lunch, return through the same lobby to West 48th Street. Head for West 50th for Top of the Rock or Radio City."
              ],
              "headsUp": "The suggested lunch slot depends on available tables.",
              "checked": "2026-12-24",
              "links": [
                {
                  "label": "Bar Rocco holiday service and booking",
                  "url": "https://www.barroccony.com/event/christmas-day/"
                },
                {
                  "label": "Amasa Christmas Day menu and booking",
                  "url": "https://www.amasany.com/event/christmas-day-amasa/"
                }
              ],
              "prepare": "Check the event page for seats at your time and complete the booking if you want a table.",
              "backup": "Amasa at Rockefeller Center lists Christmas Day food service from 11 a.m. to 8:30 p.m. Check for a table through its holiday page before walking over."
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
                "Arrive by 3 p.m. and follow staff signs for your entry door around West 50th or 51st Street.",
                "Open each ticket on your phone and have it ready for the scanner before joining the security line.",
                "Find the section and seat on your ticket. Allow about 90 minutes for the 4 p.m. performance.",
                "After the show, exit onto Sixth Avenue and use the dinner stop’s walking instructions."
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
                },
                {
                  "label": "Madame Tussauds Christmas opening and tickets",
                  "url": "https://www.madametussauds.com/new-york/plan-your-day/before-you-visit/opening-hours/"
                }
              ],
              "prepare": "Check the calendar for the 4 p.m. performance, buy seats if available, and open the mobile ticket before leaving lunch. Leave the restaurant by about 2:45 p.m. to be at Radio City by 3.",
              "backup": "If the show is sold out, check Madame Tussauds at 234 West 42nd Street between Seventh and Eighth. Its Christmas calendar lists 10 a.m.–9 p.m. Book around 4 p.m. if you want to go. Allow about 90 minutes and walk two blocks south to dinner."
            },
            "leg": {
              "mode": "walking",
              "time": "5–10 min",
              "note": "From West 48th Street, head toward Sixth Avenue and north to the Radio City entrances around West 50th and 51st Streets."
            },
            "source": "https://www.rockettes.com/christmas/calendar/",
            "leaveBy": "2026-12-25T14:45-05:00"
          },
          {
            "id": "boqueria-times-square",
            "title": "Christmas dinner at Boqueria Times Square",
            "kind": "flexible",
            "start": "2026-12-25T19:00-05:00",
            "end": "2026-12-25T20:30-05:00",
            "address": "Boqueria Times Square, 260 W 40th St, New York, NY 10018",
            "note": "Aim for a 7 p.m. table. Arrive earlier if you skipped the show and the restaurant can seat you.",
            "guide": {
              "hours": "Christmas Day, regular opening until 9 p.m. The venue confirms the regular à la carte menu.",
              "cost": "Pay per dish. Check the menu and any reservation terms.",
              "entry": "260 West 40th Street, between Seventh and Eighth Avenues. Use the Times Square address.",
              "prepare": "Check the West 40th Street location for a table around 7 p.m. Confirm the reservation or opt for a table at the alternative before heading out.",
              "steps": [
                "Check in by your reservation time at 260 West 40th. Leave time for the holiday crowds from Rockefeller Center.",
                "Start with croquetas or patatas bravas. If sharing paella, order it when you order the first dishes so the kitchen can start it.",
                "Allow time for the check before the 9 p.m. closing. For the subway, use the Times Square–42 St or 42 St–Port Authority station entrance that serves your line."
              ],
              "backup": "If Boqueria has no tables, check Amasa at Rockefeller Center for an earlier opening before its 8:30 p.m. Christmas close. Confirm the new table before walking over.",
              "links": [
                {
                  "label": "Boqueria Christmas hours, menu and booking",
                  "url": "https://boqueriarestaurant.com/christmas-dinner-times-square/"
                },
                {
                  "label": "Amasa Christmas service",
                  "url": "https://www.amasany.com/event/christmas-day-amasa/"
                },
                {
                  "label": "MTA service changes",
                  "url": "https://www.mta.info/alerts"
                }
              ],
              "checked": "2026-12-24"
            },
            "leg": {
              "mode": "walking",
              "time": "20–30 min from Radio City",
              "note": "From Radio City, walk south along Sixth Avenue to West 40th, then west beyond Seventh. From Madame Tussauds, use the Eighth Avenue or Seventh Avenue sidewalk to reach West 40th."
            }
          }
        ]
      }
    },
    {
      "id": "met-and-central-park",
      "date": "2026-12-26",
      "zone": "America/New_York",
      "place": "Museum Mile, Central Park and Lincoln Square",
      "title": "The Met and Central Park",
      "shortTitle": "Met & Central Park",
      "note": "Start at The Met near opening. The main route uses Bethesda Terrace, the sneaker design exhibition, Columbus Circle’s 6 p.m. lights, and dinner at Lincoln Square. The indoor route stays at The Met through early evening and finishes on Madison Avenue.",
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
            "photo": "temple-of-dendur",
            "hours": "Saturday, 10 a.m.–9 p.m. Closed on Christmas Day.",
            "cost": "Adults $30 general admission. Pay what you wish for NY State residents and NY, NJ and CT students with eligible ID.",
            "entry": "1000 Fifth Ave at 82nd Street. Step-free access via Fifth Avenue at 81st Street or the garage entrance at 80th Street.",
            "steps": [
              "Arrive at 1000 Fifth Avenue around 10 a.m. Use the 82nd Street steps or the step-free 81st Street entrance.",
              "In the Great Hall, scan your ticket or pay admission. Find the signs for Egyptian Art on Floor 1.",
              "Follow the Egyptian galleries to Gallery 131. Spend 20–30 minutes around the Temple of Dendur and pause at the windows to orient yourself.",
              "Give yourself a few minutes in the adjoining galleries, then meet by the Gallery 131 entrance at about 11:25 a.m. for the walk to Gallery 305."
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
            ],
            "prepare": "Open your admission QR code or line up for same-day admission. Bring eligibility proof for pay-what-you-wish entry. Save the map or pick up a paper copy.",
            "backup": "If Gallery 131 has a temporary closure, ask the Egyptian Art desk where you can begin and come back before lunch."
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
              "From Gallery 131, follow the museum’s Floor 1 map to Gallery 305, Medieval Sculpture Hall. Ask for the hall by number if you lose the signs.",
              "Start with a wide view of the tree. Walk along the edge of the display to look closely at the figures and animals around the base.",
              "Leave toward the Robert Lehman Collection by about 12:20 p.m. for lunch downstairs."
            ],
            "headsUp": "The museum’s Fifth Avenue and Cloisters sites have separate exhibits. This stop is on Fifth Avenue.",
            "checked": "2026-12-24",
            "links": [
              {
                "label": "2026 Met holiday display",
                "url": "https://www.metmuseum.org/press-releases/holidays-2026"
              }
            ],
            "backup": "If the hall is shoulder to shoulder, use the adjacent medieval galleries for a short loop and return before lunch."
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
              "Find the Robert Lehman Collection after the holiday tree. Take the stairs or a lift marked for the ground floor and follow The Eatery signs.",
              "Check the counter menu before joining a line. Order a sandwich, pizza or salad and use the seating area for a full break.",
              "Use the nearby restrooms if needed. At 1:35 p.m., pick the park route or return upstairs for the indoor route."
            ],
            "headsUp": "The café can be busy around lunch. The museum also lists other café options.",
            "checked": "2026-12-24",
            "links": [
              {
                "label": "Met dining, hours, and indoor map",
                "url": "https://www.metmuseum.org/plan-your-visit/dining"
              }
            ],
            "backup": "If the ground-floor line is too long, check the Great Hall Balcony Cafe on Floor 2. Use the dining link for hours and menu."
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
              "From The Met, walk south on Fifth Avenue to the park’s East 72nd Street entrance. Stay on the surface park paths and follow signs toward Bethesda Terrace.",
              "Start on the upper terrace and look out to the Lake. If the stairs are dry, go down through the tiled arcade to see the architecture and the fountain enclosure.",
              "Come back up to the central path and follow the Mall south past the Literary Walk to its southern end near 66th Street.",
              "Continue toward the park’s southwest exit at Columbus Circle for the Museum of Arts and Design."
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
            ],
            "backup": "If stairs or paths are slick, stay on the upper level. If the park closes a path, use the indoor Met route or walk along Fifth Avenue and Central Park South toward Columbus Circle."
          },
          "leg": {
            "mode": "walking",
            "time": "20–30 min",
            "note": "Exit on Fifth Avenue, go south toward East 72nd Street on the sidewalk if paths are slick, then head into the park toward the Terrace."
          },
          "endAddress": "The Mall southern entrance near 66th St, Central Park, New York, NY"
        },
        {
          "id": "mad-nike",
          "title": "Museum of Arts and Design sneaker exhibition",
          "kind": "flexible",
          "start": "2026-12-26T15:50-05:00",
          "end": "2026-12-26T17:20-05:00",
          "address": "Museum of Arts and Design, 2 Columbus Circle, New York, NY 10019",
          "note": "Allow 90 minutes for the Nike design exhibition before the museum closes.",
          "guide": {
            "hours": "Saturday 10 a.m.–6 p.m. MAD lists no docent tours on December 26.",
            "cost": "$20 general admission, $16 seniors, $14 students. Ages 12 and under free.",
            "entry": "2 Columbus Circle. Use the museum entrance facing the circle and ask about the Nike galleries.",
            "steps": [
              "From Columbus Circle, cross at the light to 2 Columbus Circle. Buy or show your ticket in the lobby.",
              "Ask for Nike: Form Follows Motion and which floor to start on. Use the elevator where helpful.",
              "Spend time with the early running shoes and experimental prototypes before the later sneaker and sport sections. Use the venue’s audio guide if you want extra context.",
              "Leave by 5:20 p.m. for the 6 p.m. holiday lights across the circle."
            ],
            "backup": "If admission is sold out or you want a free stop, cross straight to the indoor Shops at Columbus Circle and watch the next half-hourly light show.",
            "links": [
              {
                "label": "MAD holiday hours, December 26 note, and admission",
                "url": "https://www.madmuseum.org/visit"
              },
              {
                "label": "Nike exhibition dates and highlights",
                "url": "https://madmuseum.org/press/releases/track-street-museum-arts-and-design-presents-exhibition-chronicling-fifty-years-nike"
              }
            ],
            "checked": "2026-12-24"
          },
          "leg": {
            "mode": "walking",
            "time": "20–25 min from the Mall",
            "note": "From the south end of the Mall, follow signed park paths toward the southwest corner and Columbus Circle. At the circle use a marked crosswalk to the museum at 2 Columbus Circle."
          }
        },
        {
          "id": "columbus-circle-stars",
          "title": "Holiday Under the Stars at Columbus Circle",
          "kind": "flexible",
          "start": "2026-12-26T17:40-05:00",
          "end": "2026-12-26T18:30-05:00",
          "address": "The Shops at Columbus Circle, 10 Columbus Circle, New York, NY 10019",
          "note": "Get inside by 5:50 p.m. for the 6 p.m. show in the Great Room.",
          "guide": {
            "hours": "The 2026 display runs Nov 9–Jan 3. Shows start at 5 p.m. and repeat every 30 minutes.",
            "cost": "Free to watch in the atrium.",
            "entry": "Enter at 10 Columbus Circle and follow signs to the Great Room.",
            "steps": [
              "Enter the shops at 10 Columbus Circle and find the suspended stars in the Great Room.",
              "Pick a spot where you can look up without blocking the ground-floor flow. For a higher angle, try the public upper-level rail.",
              "Watch the 6 p.m. cycle, then take a seated break if you find space. Walk toward Lincoln Square at about 6:30 p.m."
            ],
            "backup": "If you miss 6 p.m., watch the 6:30 cycle and allow 10–15 minutes to walk to your dinner table.",
            "links": [
              {
                "label": "2026 show dates, location and cadence",
                "url": "https://www.theshopsatcolumbuscircle.com/stories/holiday-under-the-stars-2026/"
              }
            ],
            "checked": "2026-12-24"
          },
          "leg": {
            "mode": "walking",
            "time": "5–10 min across the circle",
            "note": "Use the marked crossings from 2 Columbus Circle to the glass entrance at 10 Columbus Circle."
          }
        },
        {
          "id": "smith-lincoln-square",
          "title": "Dinner at The Smith, Lincoln Square",
          "kind": "flexible",
          "start": "2026-12-26T19:00-05:00",
          "end": "2026-12-26T20:30-05:00",
          "address": "The Smith Lincoln Square, 1900 Broadway at W 63rd St, New York, NY 10023",
          "note": "Aim for a 7 p.m. table across from Lincoln Center.",
          "guide": {
            "hours": "Saturday 9 a.m.–midnight per the location’s posted hours.",
            "cost": "À la carte dinner. The menu lists the bar steak at $39, with other options available.",
            "entry": "1900 Broadway at West 63rd Street. Use the Lincoln Square location.",
            "prepare": "Check for a 7 p.m. table and confirm Lincoln Square. Book ahead if you want to avoid a wait around showtime.",
            "steps": [
              "From Columbus Circle, walk up Broadway to 63rd Street. If you have time, look across at Lincoln Center before checking in.",
              "Order a main from the dinner menu. The bar steak is listed with fries, and the menu also has lighter options.",
              "After dinner, walk to 66 St–Lincoln Center for the 1 or back to 59 St–Columbus Circle for additional lines. Check which entrance serves your direction."
            ],
            "backup": "If you can’t get the dinner slot, use the Columbus Circle dining directory to pick a nearby table before leaving the light show.",
            "links": [
              {
                "label": "The Smith Lincoln Square hours, menus and reservations",
                "url": "https://thesmithrestaurant.com/location/lincoln-square/"
              },
              {
                "label": "Columbus Circle dining",
                "url": "https://www.theshopsatcolumbuscircle.com/dining/"
              },
              {
                "label": "MTA subway map",
                "url": "https://www.mta.info/map/36951"
              }
            ],
            "checked": "2026-12-24"
          },
          "leg": {
            "mode": "walking",
            "time": "10–15 min",
            "note": "Exit to Columbus Circle and walk north on Broadway. Turn at West 63rd Street to the restaurant at 1900 Broadway."
          }
        }
      ],
      "indoor": {
        "note": "Spend the afternoon and early evening inside The Met with specific galleries and a café break. Dinner at Serafina takes a short walk from Fifth Avenue.",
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
              "photo": "temple-of-dendur",
              "hours": "Saturday, 10 a.m.–9 p.m. Closed on Christmas Day.",
              "cost": "Adults $30 general admission. Pay what you wish for NY State residents and NY, NJ and CT students with eligible ID.",
              "entry": "1000 Fifth Ave at 82nd Street. Step-free access via Fifth Avenue at 81st Street or the garage entrance at 80th Street.",
              "steps": [
                "Arrive at 1000 Fifth Avenue around 10 a.m. Use the 82nd Street steps or the step-free 81st Street entrance.",
                "In the Great Hall, scan your ticket or pay admission. Find the signs for Egyptian Art on Floor 1.",
                "Follow the Egyptian galleries to Gallery 131. Spend 20–30 minutes around the Temple of Dendur and pause at the windows to orient yourself.",
                "Give yourself a few minutes in the adjoining galleries, then meet by the Gallery 131 entrance at about 11:25 a.m. for the walk to Gallery 305."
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
              ],
              "prepare": "Open your admission QR code or line up for same-day admission. Bring eligibility proof for pay-what-you-wish entry. Save the map or pick up a paper copy.",
              "backup": "If Gallery 131 has a temporary closure, ask the Egyptian Art desk where you can begin and come back before lunch."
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
                "From Gallery 131, follow the museum’s Floor 1 map to Gallery 305, Medieval Sculpture Hall. Ask for the hall by number if you lose the signs.",
                "Start with a wide view of the tree. Walk along the edge of the display to look closely at the figures and animals around the base.",
                "Leave toward the Robert Lehman Collection by about 12:20 p.m. for lunch downstairs."
              ],
              "headsUp": "The museum’s Fifth Avenue and Cloisters sites have separate exhibits. This stop is on Fifth Avenue.",
              "checked": "2026-12-24",
              "links": [
                {
                  "label": "2026 Met holiday display",
                  "url": "https://www.metmuseum.org/press-releases/holidays-2026"
                }
              ],
              "backup": "If the hall is shoulder to shoulder, use the adjacent medieval galleries for a short loop and return before lunch."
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
                "Find the Robert Lehman Collection after the holiday tree. Take the stairs or a lift marked for the ground floor and follow The Eatery signs.",
                "Check the counter menu before joining a line. Order a sandwich, pizza or salad and use the seating area for a full break.",
                "Use the nearby restrooms if needed. At 1:35 p.m., pick the park route or return upstairs for the indoor route."
              ],
              "headsUp": "The café can be busy around lunch. The museum also lists other café options.",
              "checked": "2026-12-24",
              "links": [
                {
                  "label": "Met dining, hours, and indoor map",
                  "url": "https://www.metmuseum.org/plan-your-visit/dining"
                }
              ],
              "backup": "If the ground-floor line is too long, check the Great Hall Balcony Cafe on Floor 2. Use the dining link for hours and menu."
            },
            "leg": {
              "mode": "inside",
              "time": "10–15 min inside",
              "note": "From Gallery 305, follow museum signs toward the Robert Lehman Collection and go down to the ground floor."
            }
          },
          {
            "id": "met-afternoon",
            "title": "The American Wing and Gallery 760",
            "kind": "flexible",
            "start": "2026-12-26T14:05-05:00",
            "end": "2026-12-26T15:15-05:00",
            "address": "American Wing, The Met Fifth Avenue, 1000 Fifth Ave, New York, NY 10028",
            "note": "Start at the American Wing Court, then see Washington Crossing the Delaware in Gallery 760.",
            "guide": {
              "hours": "Saturday, 10 a.m.–9 p.m.",
              "cost": "Included with the day’s Met admission.",
              "entry": "From lunch, use the museum signs and elevators to reach the American Wing, then Gallery 760.",
              "steps": [
                "Find the American Wing in the museum map and start in the Charles Engelhard Court.",
                "Look around the court, then follow Gallery 760 signs or ask a guard for Washington Crossing the Delaware.",
                "Spend 15 minutes in Gallery 760 and use the remaining time for one nearby room. Leave about 15 minutes to reach Gallery 199."
              ],
              "headsUp": "This is an in-museum transfer. Keep your admission ticket handy if staff ask for it.",
              "checked": "2026-12-24",
              "links": [
                {
                  "label": "Met map and gallery information",
                  "url": "https://www.metmuseum.org/plan-your-visit"
                },
                {
                  "label": "Washington Crossing the Delaware and Gallery 760",
                  "url": "https://www.metmuseum.org/art/collection/search/11417"
                }
              ]
            },
            "leg": {
              "mode": "inside",
              "time": "5–15 min inside",
              "note": "From the ground-floor Eatery, take a nearby lift or stair back to the main galleries."
            },
            "source": "https://www.metmuseum.org/plan-your-visit"
          },
          {
            "id": "met-greek-exhibition",
            "title": "Across Wine-Dark Seas, Gallery 199",
            "kind": "flexible",
            "start": "2026-12-26T15:35-05:00",
            "end": "2026-12-26T16:45-05:00",
            "address": "Gallery 199, The Met Fifth Avenue, 1000 Fifth Ave, New York, NY 10028",
            "note": "Use Gallery 199 for the December exhibition on trade and art across the ancient Mediterranean.",
            "guide": {
              "hours": "On view December 20, 2026–April 11, 2027. The museum closes at 9 p.m. Saturday.",
              "cost": "Included with today’s Met admission.",
              "entry": "Gallery 199, The Met Fifth Avenue. Check the map for the route from the American Wing.",
              "steps": [
                "Follow floor signs or ask the nearest gallery attendant for Gallery 199, Across Wine-Dark Seas.",
                "Look for the terracotta cup with Herakles at sea, then compare two objects from different ports or cultures.",
                "Read the introductory map to orient yourself and leave by around 4:45 p.m. for the café."
              ],
              "backup": "If the exhibition entrance is busy, see one nearby Greek and Roman gallery first, then return. Keep the café and dinner windows flexible.",
              "links": [
                {
                  "label": "Exhibition dates, Gallery 199 and featured objects",
                  "url": "https://www.metmuseum.org/exhibitions/across-wine-dark-seas-art-and-identity-beyond-ancient-greece"
                },
                {
                  "label": "Museum hours and map",
                  "url": "https://www.metmuseum.org/plan-your-visit"
                }
              ],
              "checked": "2026-12-24"
            },
            "leg": {
              "mode": "inside",
              "time": "12–20 min inside",
              "note": "Use the museum map from the American Wing to Gallery 199. Take the nearest signed elevator when changing floors."
            }
          },
          {
            "id": "met-balcony-cafe",
            "title": "Coffee break at the Great Hall Balcony Cafe",
            "kind": "flexible",
            "start": "2026-12-26T17:05-05:00",
            "end": "2026-12-26T17:45-05:00",
            "address": "Great Hall Balcony Cafe, Floor 2, The Met Fifth Avenue, 1000 Fifth Ave, New York, NY 10028",
            "note": "Take a proper seated break before the last exhibition.",
            "guide": {
              "hours": "The Met lists this café open Saturdays 11 a.m.–8 p.m.",
              "cost": "Pay per item. Drinks, snacks and light food.",
              "entry": "Great Hall Balcony, Floor 2. Go to Balcony Cafe, which is open to regular visitors.",
              "steps": [
                "Find the Great Hall and go up to the Floor 2 balcony by elevator or stairs.",
                "Look for the public Great Hall Balcony Cafe. Order a coffee, tea or snack and use this stop to rest your feet.",
                "Head back toward the Great Hall around 5:45 p.m. and follow Costume Art signs."
              ],
              "backup": "If there’s a long café line, take a seated break in a public gallery where benches are available. The next stop is close to the Great Hall.",
              "links": [
                {
                  "label": "Met café hours and menus",
                  "url": "https://www.metmuseum.org/plan-your-visit/dining"
                }
              ],
              "checked": "2026-12-24"
            },
            "leg": {
              "mode": "inside",
              "time": "10–15 min inside",
              "note": "From Gallery 199, follow signs to the Great Hall, then use stairs or a lift to reach its second-floor balcony."
            }
          },
          {
            "id": "met-costume-art",
            "title": "Costume Art in the Nast Galleries",
            "kind": "flexible",
            "start": "2026-12-26T18:00-05:00",
            "end": "2026-12-26T18:55-05:00",
            "address": "Gallery 099, The Met Fifth Avenue, 1000 Fifth Ave, New York, NY 10028",
            "note": "Finish in Gallery 099, then head along Fifth Avenue to dinner.",
            "guide": {
              "hours": "On view through January 10, 2027. Saturday museum hours 10 a.m.–9 p.m.",
              "cost": "Included with today’s Met admission.",
              "entry": "Gallery 099 in the Nast Galleries, adjacent to the Great Hall. Use the gallery’s signed public entrance.",
              "steps": [
                "From the café, return toward the Great Hall and follow signs for Costume Art or ask for Gallery 099.",
                "Pick two displays pairing a garment with another artwork and look at how similar forms are presented in each.",
                "Exit through the Great Hall near 7 p.m. Leave enough time to get coats and walk to Madison Avenue."
              ],
              "backup": "If Gallery 099 is full, do a short last gallery loop near the Great Hall and leave at the planned dinner time.",
              "links": [
                {
                  "label": "Costume Art dates and Gallery 099 map",
                  "url": "https://www.metmuseum.org/exhibitions/costume-art"
                },
                {
                  "label": "Met hours and exits",
                  "url": "https://www.metmuseum.org/plan-your-visit"
                }
              ],
              "checked": "2026-12-24"
            },
            "leg": {
              "mode": "inside",
              "time": "10–15 min inside",
              "note": "Return from the balcony toward the Great Hall and follow the gallery signs for 099."
            }
          },
          {
            "id": "serafina-madison",
            "title": "Dinner at Serafina on Madison Avenue",
            "kind": "flexible",
            "start": "2026-12-26T19:20-05:00",
            "end": "2026-12-26T20:45-05:00",
            "address": "Serafina Fabulous Pizza, 1022 Madison Ave, New York, NY 10075",
            "note": "Aim for a 7:20 p.m. table at the 79th Street location.",
            "guide": {
              "hours": "The location posts daily hours of 11:30 a.m.–10 p.m.",
              "cost": "À la carte pizza and Italian dishes. Check the posted menu for current prices.",
              "entry": "1022 Madison Avenue near East 79th Street. Request indoor seating if needed.",
              "prepare": "Check the 79th Street location for a 7:20 p.m. reservation. Several Serafina locations have similar names.",
              "steps": [
                "Exit The Met onto Fifth Avenue and walk south to East 79th Street. Turn east one block to Madison Avenue and find number 1022.",
                "Check in at the host stand. Share a pizza or order pasta from the location’s all-day menu.",
                "After dinner, use the MTA planner for your destination. For the 6, walk east to Lexington Avenue and south to 77th Street."
              ],
              "backup": "If the Madison Avenue location is full, check Uva at 1486 Second Avenue. Its posted Saturday hours cover dinner, and it accepts walk-ins and Resy reservations.",
              "links": [
                {
                  "label": "Serafina 79th hours, menus and reservations",
                  "url": "https://www.serafinarestaurant.com/fabulous-pizza-79th"
                },
                {
                  "label": "Uva hours and booking",
                  "url": "https://www.uvanyc.com/"
                },
                {
                  "label": "Official subway map",
                  "url": "https://www.mta.info/map/36951"
                }
              ],
              "checked": "2026-12-24"
            },
            "leg": {
              "mode": "walking",
              "time": "12–20 min with coat check",
              "note": "Leave the Great Hall from the Fifth Avenue entrance, walk south to East 79th, and turn east toward Madison Avenue."
            }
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
      "shortTitle": "Harbor & DUMBO",
      "note": "Aim for the 10:30 a.m. ferry and get to Pier 1 before the 4:35 p.m. sunset. The main route stays in Brooklyn for pizza and a short skyline walk after dinner. The indoor route stays at the World Trade Center and Brookfield Place through dinner.",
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
              "Get to the Whitehall building by 10:15 a.m. Follow Staten Island Ferry signs to the upstairs waiting area and the 10:30 boarding gates.",
              "Once aboard, use the right side going out if you want a Statue of Liberty view. Stay in the cabin if the deck is too windy.",
              "At St. George, follow the exit so you can re-enter the Manhattan boarding area on the terminal side. Everyone has to get off at the end of the crossing.",
              "Try for the 11 a.m. return. If you miss it, board the 11:30 for an approximately 11:55 a.m. Whitehall arrival.",
              "At Whitehall, leave toward South Street and Bowling Green. Start the walk to the memorial on Broadway."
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
            ],
            "prepare": "Check NYC DOT for any last-minute advisory. Free for everyone. You can reach Whitehall from South Ferry (1) or Whitehall Street (R), depending on service.",
            "backup": "If ferry service is interrupted or the harbor is uncomfortable, switch to the World Trade Center indoor route before boarding."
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
              "Enter the WTC campus toward Greenwich Street and look for the two recessed pools. Start around the south pool.",
              "Take a few quiet minutes at the names along the parapet. Walk north across the plaza to the second pool if the weather allows.",
              "Leave via the east or north side of the campus and head toward Broadway and City Hall Park for the bridge approach."
            ],
            "headsUp": "The museum is a separate timed visit. Switch to the indoor route if you want to include it.",
            "checked": "2026-12-24",
            "links": [
              {
                "label": "Memorial and museum visitor information",
                "url": "https://www.911memorial.org/visit"
              }
            ],
            "backup": "Use the Oculus for a sheltered stop if rain picks up. The museum pavilion has its own timed ticket. Switch to the indoor route if you want to visit it."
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
            "photo": "brooklyn-bridge",
            "hours": "The visit is planned for daylight. Check current conditions before walking.",
            "cost": "Free to walk. MTA subway alternative: $3 base fare for most riders.",
            "entry": "Manhattan pedestrian access is on Centre Street near Brooklyn Bridge–City Hall.",
            "steps": [
              "At the Centre Street entrance opposite City Hall Park, follow the signs for the Brooklyn Bridge pedestrian walkway. Stay on the elevated pedestrian path.",
              "Walk across toward Brooklyn. Plan for 35–55 minutes including photos and waiting behind other pedestrians.",
              "In Brooklyn, use the Prospect Street stairs toward DUMBO if they suit you. You will come out near Washington Street.",
              "For a route without that staircase, stay on the walkway to the Tillary Street and Boerum Place ramp. Navigate from that ramp to 55 Water Street and allow more time."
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
            ],
            "backup": "If you want to keep the Brooklyn afternoon but skip the crossing, check an A or C from Fulton Street to High Street in Brooklyn. Follow the service alerts before tapping in."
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
              "Enter Empire Stores at 55 Water Street. Go to the ground-floor food hall and do one loop to compare vendors before ordering.",
              "Choose a counter with a short line. If you split up, pick a table or a clear meeting point first.",
              "Eat inside and take a break before going back out. Leave via the waterfront side and head toward Jane’s glass pavilion."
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
            ],
            "backup": "If a kitchen is closed, try another vendor in the hall. If you skipped the bridge and arrived late, use the waterfront exit to go directly to Pier 1 after lunch."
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
              "Walk from Empire Stores toward the glass pavilion between the bridges. Follow the carousel ticket signs at the entrance.",
              "Buy a $4 ticket if you want to ride. If the next ride has a line, set a 3:35 p.m. cutoff so you can still reach the sunset stop.",
              "Take the waterfront path toward the Brooklyn Bridge and then farther south to the Pier 1 entrance."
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
            ],
            "backup": "If the carousel is closed or the line runs long, continue directly to Pier 1 for more daylight."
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
              "Enter Pier 1 at the foot of Old Fulton Street and take the waterfront path to the open view across to Lower Manhattan.",
              "Arrive around 3:50 p.m. and look toward the harbor before sunset around 4:35 p.m. Stay on the public paths along the water.",
              "At about 4:40 p.m., return toward Old Fulton Street. Continue under the Brooklyn Bridge if you booked the rink, or take a warm break before pizza."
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
            ],
            "backup": "If the pier feels too exposed, warm up at Empire Stores and use the dinner stop’s guide. If the whole waterfront is unpleasant, switch to the indoor route."
          },
          "leg": {
            "mode": "walking",
            "time": "8–12 min",
            "note": "From the carousel, use the waterfront path south toward Fulton Ferry Landing and the Pier 1 entrance."
          }
        },
        {
          "id": "roebling-rink",
          "title": "Optional skate under the Brooklyn Bridge",
          "kind": "flexible",
          "start": "2026-12-27T16:55-05:00",
          "end": "2026-12-27T18:05-05:00",
          "address": "Roebling Rink, Emily Warren Roebling Plaza, Brooklyn Bridge Park, Brooklyn, NY 11201",
          "note": "Look for a session you can check into around 5 p.m. Skip it if the rink closes for weather or you want a slower evening.",
          "guide": {
            "hours": "Brooklyn Bridge Park posts weekend hours 10:30 a.m.–10 p.m. Holiday session times and weather closures vary.",
            "cost": "NYC residents $16 admission and $8 rental. Nonresidents $20 admission and $12 rental, inclusive of fees.",
            "entry": "Emily Warren Roebling Plaza under the Brooklyn Bridge. Look for the rink check-in at the plaza.",
            "prepare": "Check the December 27 session calendar before paying. Confirm the session window, mark the waiver and add rentals if needed.",
            "steps": [
              "Book a session that allows check-in around 5 p.m., or skip this optional stop if the time doesn’t fit.",
              "Show your ticket and waiver at the booth. Get the wristband, pick up rental skates, and use the storage area for your bag.",
              "Skate during your hour, then return rentals. Leave for Old Fulton Street by about 6:05 p.m."
            ],
            "backup": "If you skip the ice, stay warm at Empire Stores and walk back for dinner. If you’re ready to eat earlier, Juliana’s begins dinner at 4 p.m. and seats walk-ins.",
            "links": [
              {
                "label": "Rink booking calendar, waiver and check-in",
                "url": "https://www.roeblingrink.com/"
              },
              {
                "label": "Park announcement and prices",
                "url": "https://brooklynbridgepark.org/press-releases/ice-skating-season-at-roebling-rink-at-brooklyn-bridge-park-returns-november-14/"
              }
            ],
            "checked": "2026-12-24"
          },
          "leg": {
            "mode": "walking",
            "time": "8–12 min along the waterfront",
            "note": "From Pier 1, head north past Fulton Ferry Landing and under the Brooklyn Bridge. Follow signs for Emily Warren Roebling Plaza."
          }
        },
        {
          "id": "julianas-dinner",
          "title": "Dinner at Juliana’s Pizza",
          "kind": "flexible",
          "start": "2026-12-27T18:20-05:00",
          "end": "2026-12-27T19:45-05:00",
          "address": "Juliana’s Pizza, 19 Old Fulton St, Brooklyn, NY 11201",
          "note": "Join the walk-in line with your whole group. Try the Margherita if you’re sharing a pie.",
          "guide": {
            "hours": "Sunday dinner 4–9 p.m. December 27 falls outside the restaurant’s listed holiday closures.",
            "cost": "À la carte pizzas and other dishes. Check the menu before ordering.",
            "entry": "19 Old Fulton Street, uphill from the water. Confirm the name on the storefront.",
            "prepare": "Meet the whole group at the door. Juliana’s seats complete parties and doesn’t take reservations.",
            "steps": [
              "From the rink or waterfront, walk to Old Fulton Street. Look for number 19 across from the Pier 1 approach.",
              "Ask for the current wait. If it’s short, join the line with everyone present and look at the menu while you wait.",
              "Share the classic Margherita for the coal-oven style or choose another pie. Leave around 7:45 p.m. if doing the final walk."
            ],
            "backup": "If the wait is more than about 25 minutes, use Time Out Market at 55 Water Street. The market lists Sunday hours until 10 p.m., with vendor hours varying.",
            "links": [
              {
                "label": "Juliana’s Sunday hours and address",
                "url": "https://www.julianaspizza.com/contact"
              },
              {
                "label": "Walk-in policy and menu guidance",
                "url": "https://www.julianaspizza.com/plan-your-visit"
              },
              {
                "label": "Time Out Market vendors and hours",
                "url": "https://www.timeout.com/time-out-market-new-york"
              }
            ],
            "checked": "2026-12-24"
          },
          "leg": {
            "mode": "walking",
            "time": "5–10 min",
            "note": "From the rink, head south to Old Fulton Street, then turn inland. If starting at Empire Stores, walk west along Water Street to Old Fulton."
          }
        },
        {
          "id": "dumbo-after-dark",
          "title": "Fulton Ferry Landing and Squibb Bridge after dark",
          "kind": "flexible",
          "start": "2026-12-27T19:55-05:00",
          "end": "2026-12-27T20:30-05:00",
          "address": "Fulton Ferry Landing, 1 Water St, Brooklyn, NY 11201",
          "note": "Do a short after-dark skyline loop if the paths are dry. Finish uphill at Squibb Park or head straight to the subway.",
          "guide": {
            "hours": "Park generally 6 a.m.–1 a.m. Squibb Park and Bridge are open 8 a.m.–10 p.m., subject to closures.",
            "cost": "Free.",
            "entry": "Fulton Ferry Landing is at the foot of Old Fulton Street. Squibb Bridge links the Pier 1 Greenway and Brooklyn Heights.",
            "steps": [
              "Walk downhill on Old Fulton Street to the landing. Pause at the rail for the lit bridge and Lower Manhattan skyline.",
              "If the path is open, continue south along the Pier 1 Greenway and take the signed Squibb Bridge up to Squibb Park.",
              "From the Brooklyn Heights end, check the route to Clark Street for the 2/3 or High Street for the A/C. Follow current service alerts for the line you need."
            ],
            "backup": "Skip the waterfront if it’s wet or windy. Go straight from dinner to High Street via the neighborhood sidewalks. Check the MTA for accessible alternatives if needed.",
            "links": [
              {
                "label": "Fulton Ferry Landing entrance and views",
                "url": "https://brooklynbridgepark.org/places-to-see/fulton-ferry-landing/"
              },
              {
                "label": "Squibb Bridge hours and approaches",
                "url": "https://brooklynbridgepark.org/places-to-see/squibb-park-bridge/"
              },
              {
                "label": "Brooklyn Bridge Park hours and alerts",
                "url": "https://brooklynbridgepark.org/about/"
              },
              {
                "label": "MTA planned changes",
                "url": "https://www.mta.info/alerts"
              }
            ],
            "checked": "2026-12-24"
          },
          "leg": {
            "mode": "walking",
            "time": "5–8 min to the landing",
            "note": "From 19 Old Fulton, walk downhill toward the river and enter the landing at the end of the street."
          },
          "endAddress": "Squibb Park, Middagh St and Columbia Heights, Brooklyn, NY 11201"
        }
      ],
      "indoor": {
        "note": "Use the Oculus, Eataly, the 9/11 Museum and Brookfield Place. Book a museum entry if available. The walk to the museum pavilion is outdoors, then the WTC passage gives you a sheltered way west.",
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
              "photo": "oculus",
              "hours": "Retail posts Sunday hours starting at 11 a.m.; shop hours vary.",
              "cost": "Free to walk through the public concourse.",
              "entry": "Oculus, World Trade Center. Use the Church Street entrance or follow the WTC transit signs underground.",
              "steps": [
                "Enter from Church Street or through the WTC subway concourse. Walk to the upper rim for a broad view through the white ribs.",
                "Take a stair, escalator or elevator to the floor of the hall. Do a short loop and check the direction signs rather than leaving the building.",
                "From the lower concourse, follow directions toward 4 World Trade Center and Liberty Street for Eataly."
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
              ],
              "backup": "If a corridor is closed, ask a WTC attendant for indoor access to 4 WTC or use the Liberty Street entrance once you are ready to go outside."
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
                "Use the elevator or escalator to Floor 3 at 4 World Trade Center. Start near the market counters to see which ones are serving.",
                "Choose a counter meal for the shortest wait or check a restaurant table if you have extra time. Pick a seat with time to eat.",
                "Leave the market by about 1:15 p.m. Use the restrooms before going down to Liberty Street. Get to the museum pavilion early for screening."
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
              ],
              "backup": "If the sit-down tables are full, pick up a counter lunch in the marketplace. Keep the museum ticket time as the hard deadline."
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
            "end": "2026-12-27T16:15-05:00",
            "address": "9/11 Memorial Museum, 180 Greenwich St, New York, NY 10007",
            "note": "Target 2 p.m. Confirm a timed ticket before using this route.",
            "guide": {
              "hours": "Sunday, December 27, 9 a.m.–9 p.m. under extended holiday hours. Last admission is one hour before closing.",
              "cost": "Paid timed entry at the suggested time. Check current price and availability on the official ticket page.",
              "entry": "Museum pavilion, 180 Greenwich St, at the 9/11 Memorial.",
              "steps": [
                "Walk from Liberty Street into the memorial plaza and look for the angled glass museum pavilion. Have the timed ticket ready at the entrance.",
                "After screening, follow the museum route down toward the large artifacts and Foundation Hall. Take the elevator if needed.",
                "Choose the historical exhibition or the memorial exhibition, then give yourself time to sit or take a break before leaving.",
                "Exit around 4:15 p.m. Walk back toward the Oculus for the indoor passage under West Street to Brookfield Place."
              ],
              "headsUp": "The outdoor memorial and museum have separate access. The museum contains intense material.",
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
              ],
              "prepare": "Check for a 2 p.m. timed ticket on December 27. Leave Eataly by 1:15 p.m. and allow extra time for ticket scanning and security.",
              "backup": "If 2 p.m. is sold out, check for another time. If no ticket works, visit the free outdoor pools if weather permits or go directly to Brookfield Place."
            },
            "leg": {
              "mode": "walking",
              "time": "5–10 min plus security",
              "note": "Leave Eataly toward the memorial plaza and follow signs to the museum pavilion at 180 Greenwich."
            },
            "source": "https://www.911memorial.org/special-and-extended-hours"
          },
          {
            "id": "winter-garden",
            "title": "Brookfield Place Winter Garden and Hudson view",
            "kind": "flexible",
            "start": "2026-12-27T16:35-05:00",
            "end": "2026-12-27T18:05-05:00",
            "address": "Winter Garden, Brookfield Place, 230 Vesey St, New York, NY 10281",
            "note": "Take the WTC passage under West Street. Warm up under the palms and look over the marina from inside.",
            "guide": {
              "hours": "Brookfield Place’s Sunday shops and Hudson Eats list 7 p.m. closing. Individual hours vary.",
              "cost": "Free atrium. Drinks or food cost extra.",
              "entry": "Use the WTC West Concourse beneath West Street, or 230 Vesey Street at street level. Follow signs to the Winter Garden.",
              "steps": [
                "From the museum, walk back toward the Oculus and take the West Concourse marked for Brookfield Place.",
                "Go up to the Winter Garden and walk among the palms. Look through the west-facing glass toward North Cove Marina.",
                "Use the public seating or go up to Hudson Eats for a drink before 7 p.m. The main evening dinner is in the same complex."
              ],
              "backup": "If the underpass is closed, follow WTC staff directions to the street crossing and enter via Vesey or Liberty. You can also go directly to dinner if your museum visit runs late.",
              "links": [
                {
                  "label": "Brookfield Place hours, access and restrooms",
                  "url": "https://www.bfplny.com/faq/"
                },
                {
                  "label": "Directions and indoor connections",
                  "url": "https://www.bfplny.com/visit/getting-here/"
                }
              ],
              "checked": "2026-12-24"
            },
            "leg": {
              "mode": "walking",
              "time": "12–20 min via the WTC concourse",
              "note": "From the museum pavilion walk toward the Oculus. Follow the westbound Brookfield Place signs through the passage under West Street, then take an escalator or elevator to the Winter Garden."
            }
          },
          {
            "id": "pj-clarkes-hudson",
            "title": "Dinner at P.J. Clarke’s on the Hudson",
            "kind": "flexible",
            "start": "2026-12-27T18:30-05:00",
            "end": "2026-12-27T20:25-05:00",
            "address": "P.J. Clarke’s On the Hudson, Brookfield Place, 250 Vesey St, New York, NY 10281",
            "note": "Book a 6:30 p.m. table in the Brookfield Place location for a warm end to the day.",
            "guide": {
              "hours": "The location posts Sunday hours of 11:30 a.m.–10 p.m.",
              "cost": "À la carte burgers, seafood and other dishes. Check the location menu.",
              "entry": "250 Vesey Street at the marina side of Brookfield Place. Follow signs for P.J. Clarke’s in the complex.",
              "prepare": "Use the On the Hudson location’s booking page for a table around 6:30 p.m. Ask whether an indoor window table is available.",
              "steps": [
                "From the Winter Garden, follow the Brookfield Place directory toward 250 Vesey and the restaurant across from Hudson Eats.",
                "Check in, then order a burger, seafood or another main. Take this as a seated break after the museum.",
                "For the return, ask for the connection toward the Oculus and Fulton Street if it’s open. Check your route and service alerts before leaving the building."
              ],
              "backup": "If P.J. Clarke’s has no tables, eat earlier at Hudson Eats. Its posted Sunday closing is 7 p.m., and individual vendors can close sooner.",
              "links": [
                {
                  "label": "P.J. Clarke’s Sunday hours, menu and booking",
                  "url": "https://pjclarkes.com/location/on-the-hudson/"
                },
                {
                  "label": "Hudson Eats Sunday closing",
                  "url": "https://www.bfplny.com/faq/"
                },
                {
                  "label": "Local subway service",
                  "url": "https://www.mta.info/alerts"
                }
              ],
              "checked": "2026-12-24"
            },
            "leg": {
              "mode": "inside",
              "time": "5–10 min on site",
              "note": "Stay inside Brookfield Place. Use the directory toward 250 Vesey Street and look for the restaurant across from Hudson Eats."
            }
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
      "title": "Confirm Friday dinner and optional tickets",
      "note": "Check for a Boqueria table around 7 p.m. and confirm Christmas lunch if you want it. Choose Top of the Rock on the main route or the 4 p.m. Rockettes show on the indoor route. Madame Tussauds is the show’s fallback.",
      "links": [
        {
          "label": "Boqueria Times Square Christmas booking",
          "url": "https://boqueriarestaurant.com/christmas-dinner-times-square/"
        },
        {
          "label": "Christmas lunch at Bar Rocco",
          "url": "https://www.barroccony.com/event/christmas-day/"
        },
        {
          "label": "Top of the Rock holiday tickets",
          "url": "https://www.rockefellercenter.com/holiday-top-of-the-rock/"
        },
        {
          "label": "Rockettes calendar",
          "url": "https://www.rockettes.com/christmas/calendar/"
        },
        {
          "label": "Madame Tussauds holiday hours",
          "url": "https://www.madametussauds.com/new-york/plan-your-day/before-you-visit/opening-hours/"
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
      "id": "weekend-dinner",
      "title": "Choose Saturday and Sunday dinner after selecting routes",
      "note": "Saturday: The Smith at Lincoln Square or Serafina on Madison Avenue. Sunday: Juliana’s seats walk-ins with the full group present, or reserve P.J. Clarke’s on the Hudson. Aim to finish around 8:30 p.m.",
      "links": [
        {
          "label": "The Smith Lincoln Square",
          "url": "https://thesmithrestaurant.com/location/lincoln-square/"
        },
        {
          "label": "Serafina on Madison Avenue",
          "url": "https://www.serafinarestaurant.com/fabulous-pizza-79th"
        },
        {
          "label": "Juliana’s walk-in policy",
          "url": "https://www.julianaspizza.com/plan-your-visit"
        },
        {
          "label": "P.J. Clarke’s on the Hudson",
          "url": "https://pjclarkes.com/location/on-the-hudson/"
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
