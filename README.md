# tide-times

Prints the next few days of high and low water for the sailing club noticeboard.

## Run

    export TIDES_API_KEY=...   # from the club's account with the tide provider
    node src/cli.js harbour-east 3

The first argument is the station id, the second how many days (1 to 7, default
3). Set `TIDES_API_URL` if the provider address changes.

Under the table it prints when the slipway is usable: two hours either side of any
high water of 3.5 m or more.

## Test

    npm test

Tests use a stand-in for the HTTP call, so no key or network is needed.
