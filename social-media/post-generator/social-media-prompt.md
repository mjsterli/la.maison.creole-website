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
- Generate original event artwork using `image-generation-guide.md`: choose abstract (no people or faces), illustrated (people and faces), mixed (alternate between events), or both (two versions of every event). Default to titled abstract artwork. Research the event before generating its visual concept. Use the approved campaign images as style references.
- Use the built-in image tool when available. If unavailable, save the briefs, exact prompts and captions and report artwork as pending. Do not substitute stock photos, ImageMagick templates, gradients, or icon drawings. Keep booking details in the caption and omit logos from generated art.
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
