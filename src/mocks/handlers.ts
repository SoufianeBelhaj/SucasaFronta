import { http, HttpResponse } from 'msw'
import listings from "../data/listings.json";
import bookings from "../data/bookings.json";
import users from "../data/users.json";
import services from "../data/services.json"

const baseUrl = 'http://localhost:8080'

export const handlers = [

    // ************* User *************

    http.get('http://localhost:8080/api/user', ({ request }) => {
        return HttpResponse.json(users[0])
    }),
    http.get('http://localhost:8080/api/user/:id', ({ params }) => {
        const { id } = params as { id: string }

        if (id)
            return HttpResponse.json(users.find(user => user.id === parseInt(id)))
        return HttpResponse.json({ error: "Not Found" }, { status: 404 });
    }),

    // ************* Listings *************

    http.get('http://localhost:8080/api/listings', async ({ request }) => {
        const { searchParams } = new URL(request.url);
        const query = searchParams.get("query");
        const start = searchParams.get("start");
        const end = searchParams.get("end");
        const userId = searchParams.get("userId");

        let result = listings;
        if (query)
            result = result.filter((listing) => listing.location.toLowerCase().includes(query?.toLowerCase()));

        if (start && end)
            result = result.filter((listing) =>
                !bookings.find((booking) => booking.listingId === listing.id &&
                    (
                        (new Date(booking.start) <= new Date(start) && new Date(booking.end) >= new Date(start)) ||
                        (new Date(booking.start) <= new Date(end) && new Date(booking.end) >= new Date(end))
                    )
                )
            )

        if (userId)
            result = result.filter((listing) => listing.ownerId === parseInt(userId))

        // await delay(5000);
        return HttpResponse.json(result);
    }),
    http.post('http://localhost:8080/api/listings', async () => {
        return HttpResponse.json({ id: 1 }, { status: 201 });
    }),
    http.put('http://localhost:8080/api/listings/:id', async () => {
        return HttpResponse.json(undefined, { status: 204 });
    }),
    http.delete('http://localhost:8080/api/listings/:id', async () => {
        return HttpResponse.json(undefined, { status: 204 });
    }),
    http.get('http://localhost:8080/api/listings/prices', async () => {

        console.log('handlers: ', listings.map((listing) => listing.price));
        return HttpResponse.json(listings.map((listing) => listing.price));
    }),

    http.get('http://localhost:8080/api/listings/:id', async ({ params }) => {
        const { id } = params as { id: string };

        if (!id)
            return HttpResponse.json({ error: 'Not Found' }, { status: 404 });

        return HttpResponse.json(listings.find((listing) => listing.id === parseInt(id)));
    }),

    // ************* Bookings *************

    http.get(`${baseUrl}/api/bookings`, ({ request }) => {
        const { searchParams } = new URL(request.url);
        const listingId = searchParams.get('listingId');
        const userId = searchParams.get('userId');
        const status = searchParams.get("status");

        let result = bookings
        if (listingId)
            result = result.filter((booking) => booking.listingId === parseInt(listingId));

        if (userId)
            result = result.filter((booking) => booking.userId === parseInt(userId));

        if (status)
            result = result.filter((booking) => booking.status === status);

        return HttpResponse.json(result);
    }),
    http.get(`${baseUrl}/api/bookings/:id`, ({ params }) => {
        const { id } = params as { id: string };;

        if (!id)
            return HttpResponse.json({ error: "Not Found" }, { status: 401 });

        return HttpResponse.json(bookings.find((booking) => booking.id === parseInt(id)));
    }),
    http.post(`${baseUrl}/api/bookings`, async ({ request }) => {
        const newPost = await request.clone().json() // Post
        let data = {};
        if (typeof newPost === "object" && newPost !== null) {
            data = { id: bookings.length + 1, ...newPost };
            bookings.push(data);
        }
        return HttpResponse.json({ id: data.id }, { status: 201 });
    }),

    // ************* Amenities *************

    http.get(`${baseUrl}/api/amenities`, async () => {
        return HttpResponse.json(services);
    }),
]