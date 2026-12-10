#!/bin/sh
# Tell IndexNow (Bing and others) that the site's pages changed. Run after a deploy.
# The key is public by design: it only has to match public/<key>.txt on the site.
# Never fails the deploy.
host=www.reliable.consulting
key=371c36320b1bdad4eb80c385d6abcdf6

# GitHub Pages takes a moment to publish; the key file must be live before the ping.
i=0
until curl -sf -o /dev/null "https://$host/$key.txt"; do
  i=$((i + 1))
  if [ "$i" -ge 18 ]; then
    echo "indexnow: key file not live, skipping"
    exit 0
  fi
  sleep 10
done

urls=$(sed -n 's:.*<loc>\(.*\)</loc>.*:"\1":p' "$(dirname "$0")/../public/sitemap.xml" | paste -sd, -)
curl -s -o /dev/null -w 'indexnow: HTTP %{http_code}\n' https://api.indexnow.org/indexnow \
  -H 'Content-Type: application/json; charset=utf-8' \
  -d "{\"host\":\"$host\",\"key\":\"$key\",\"urlList\":[$urls]}" || echo "indexnow: ping failed"
exit 0
