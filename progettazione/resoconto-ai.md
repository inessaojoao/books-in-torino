##Sessione 1
Note: I started by asking AI to build me a site, not only with the teachers requirments but with all the requirments to accomplish my idea. 

AI chat: Im doing a website about all the libraries and bookshops in Torino. The site has to have three pages and the first one has to be the home page. This website can be built on HTML, CSS and JavaScript. I also need to create a mermaid scheme about all the site information. The information I wanna have in this site is about the libraries/bookshops and the books inside it so the topics are: genres of this books, languages of the books, if the bookshop is independent or a chain, if they have a website you can buy books online. Can you help me get started and organize my files?

Can you help me create the CSV? I wanted to use google sheets for the mermaid scheme and all the info.

##Sessione 2
Note: After having the website base, I started collecting information about all the bookshops and libraries of torino. I already had some data that I collected so I asked the AI to complete it for me. During this session I had some difficulty connecting the google sheets data to the website but later understood that the data wasnt appearing because I hadnt made commit.

AI chat: I started doing a google sheet with all my information for the bookshops and libraries. Can you create me the rest of the google sheet with all the bookshops and libraries of Torino. I need to add all of this bookshops: Libreria Feltrinelli; Libreria Internazionale Luxemburg; Libreria Trebisonda; Libreria Fontana; Libreria Gulliver; Libreria La Montagna; La bussola; Libreria Mercurio; Libreria bodoni spazio b; Paper cult books; Arlette; Mondadori bookstore; and if you find more bookstores in Torino, please add those too. Also add all the libraries in Torino that ypu can find. Also, please complete the information exacly like i organized it before, exacly like the one in the screenshot. 

Right now, when I try the website in live preview in VScode, the information doesn't appear. Do I need to change something in the code? Here is my places.html and the app.js

I want to change my font and colours in CSS. Leave the Times New Roman for the titles but add Popins to the body text. Also change the head color from green to this color 809bce. Also, on the Places section, when the information of the bookshops and libraries appear, all the information of the google sheet appears too. I want to only appear the name of the bookshop and the link to the website. 

In the header, when you click in home, page or books, I want it to have an underline so you know in which page you are. The underline should have this color: 274c77

##Sessione 3
Note: After having the data on google sheet, I made changes to my javascript for the images to appear in the cards in the places page. I spend a lot of time and had a lot of trouble trying to make the images to appear on the cards. After much time I understood that the problem was that in the google sheets I had writen "images_url " with a space and in the code I had written "images_url" without the space, therefore the code couldnt match the two id. 

AI chat: I updated the table in google sheets with all the images and updated the javascript with the code for my images to appear in the website, but now when I open the website, instead of all the places it only appears "undefined". Here is my java.script

Thank you, the java script issue is now resolved. But for the cards of every single library and bookshop, I wanted it to appear the name of the place, the website and the image. Right now the images are not appearing so i think the problem is the CSS. Here is my css

When I add that line of code, the data stops appearing completely. But even after adding all the links, the images continue to not appear. 

Here is the first part of the google sheets: place_id name place_type address website_url independent online_sales source_url image_url image_description place_read

##Sessione 4
Note: After talking to the teacher I understood that having a books page where the person could search for a book and it appear where the book could be bought was to complicated (there is no site in the internet that makes it certain to know if a book is sold in a specific bookshop), so I changed it. I wanted the two pages to be connected by something so I had another idea to connect everything. I made two tables, the one I already had for the places and another for reading spots, where it would take the id for places and say if the have spaces to read or not. 

AI chat: I wanted to organize my data in two different tables, a place one exactly like I already have it and a reading spot that can be intertwined with the places table. since I have place_id	name	place_type	address	website_url	independent	online_sales	source_url	image_url	image_description	place_read already on the pages google sheet, how should I organize the tab reading_spot and intertwine it with the places table?

Thank you, that's perfect. How can I update my html now? I want the same structure but I need to change the past html that was set on the books page. So now I need to change my html page for the reading places. You can keep the API by using it to add a section for “Find a book to read” feature.

##Sessione 5
Note: With guidance from the teacher, I joined the two google sheet tables. I had some trouble changing the filters in the places page to add a reading spot tab (so the user can filter the places by libraries/bookshops/reading spot) because some mismatches between the html and the app.js. After changing the filter in the reading place to have a reading spot tab, I deleted it because it was redundant (with the reading spots page).

AI chat: I changed my google sheets, so now I have only one table with this information: place_id	name	place_type	address	website_url	independent	online_sales	source_url	image_url	image_description	place_read	spot_type. Can you help me create the mermaid scheme for this google sheet?

Now I need to change my code because I changed the tables. I want the information to appear like this: in the page named places, I want it to appear the images of the libraries/bookshop, the website url and their name just like its now ,but in the filters part I want the people to be able to filter it by bookshop, library and if it has reading spots or not (spot_type in the google sheet). In the reading spots page, I want it to appear the images of the libraries/bookshop, the website url and their name only, just like in places page. Here is my app.js

The Has reading spot filter is not filtering. I think it's because the name in the google sheets is different from what I have in the code. Here is the google sheets first line:

Now no filter works in the places page, but also the reading spots page has a weird grid, it changed and it looks like its made for phones and not for computers screen. Here is my places.html, reading.html and app.js

##Sessione 6
Note: I figured out I wanted to add another page with my "Find your next read" tab because it was confusing to have it in the "reading spots" tab. So I added a new page (books.html). After finishing the data part and organization part of the website, I started changing the visual part of it. I started by the home screen.

AI chat: The images are not appearing although I already changed the url to images I actually have on my computer and on the VScode file. Here is my CSS and index.html 

In the home page, after the big photo that occupies the whole screen, when I slide down there is a verrryyy big space with nothing there. How can I fix it? Here is my index.html and my Css

##Sessione 7
Note: For the rest part of the site, I was a little lost in what to do. That way, I search for a lot of inspiration in other websites so I thought I had a good idea of what I wanted to do, but as soon as I started working, I just kept changing everything over and over again. 

AI chat: For my places page, I wanted to change the visual part a little. Instead of a blue header, I would like the header to be the same color as the background so it blends well, just like the second screenshot attached. The titles should have this color 274c77 instead of white so they can be seen well. For the part where the places appear, I would like the data to be in a big blue rectangle (use the color of the header that is in the site right now), just like the first screenshot attached. The cards with all the places are inside a white rectangle, but I wanted them to be the same color as the background (blue) Also, the footer should have the same blue color. I also wanted the filter of the places inside the blue rectangle. And in the beje part, can you make the title bigger and on the left side and the text justified to the right side. Also, instead of the little blue underline when I hover over the names of the site pages, can you make them italic when I hover over them instead?