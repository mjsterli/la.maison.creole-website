Goal: I would like to be able to generate 4 unquie social media posts for our AirBnB _La Maison Creole_. The 4 unique posts would be the same on each social media platform but would be 4 unique posts altogether.

Context:

- The AirBnB is in New Iberia, LA.
- The audience is for potential vistors for our AirBnB.
- I would like for you to use festivals, holidays, or events that's happening in the area to customize the social media post along with any pictures that promote the event.
- Use the constraints for character text for each social media site.

Requirements:

- Create a bash script that will generate social media posts.
- Please search the internet everytime the script is invoked for a calendar of events in the surrounding areas, about an hour drive away. Please file these events into a file called 'event-calendar.txt'. The part of the line will be the date of the event in the format of 'mm.dd.yyyy'. Then put the name of the event with the description. I want to append to the 'event-calendar.txt' file to accumulate events. Do not delete any events. Resort events by date when appending to the list. Also append the source website url of where this event was found at putting it in open and closed brackets '[]'.
- Please appended any website sources to the 'sources-for-events.txt' file. When appending, please resort by date.
- Change the layout of the image, the font text, and style that is being generated between social media posts.
- Use the date that I run the social media post generator as a reference for looking up festivals, holidays or events
- When creating the social media post, create a folder with the current date in the format of 'mm.dd.yyyy'. Inside of that folder, create a folder for each social media site labeling the folding with the name of the social media site. Inside of that folder, put all of the assets in that folder for the social media post.
- To be able to generate these posts, I would like to invoke a bash script. The bash script will take a parameter in to either use claude or codex to generate the social media posts. I am not using the api but the claude or codex cli.
- Don't use any of the asset images for social media posts. Try generating images when you can't find any images online relative to the event. If 50% or more of the image is an abstract background, pleaes generate a graphic picture of the event. Use the context of the event to create the graphic image.
- When using the logo to generate images, only use the logo 'la.maison.creole.logo-v1.svg'
- Put all generated 'dated-post folders' in a folder called 'posts'. Example -> posts/06.01.2026, posts/05.31.2026

Social channels:

- Facebook
- Instagram
- X
- TikTok
- Pinterest
- YouTube Shorts
- Google Business Profile
- Vrbo
