import axios from "axios";
import fs from "fs";


// const url =
//     "https://en.wikipedia.org/api/rest_v1/page/summary/Girls_Band_Cry";

export async function GET(req) {
    const { searchParams } = new URL(req.url);
    const url = searchParams.get("url");

    let cache;
    try {
        let file = fs.readFileSync("cache.json", "utf-8");
        cache = file ? JSON.parse(file) : {};
    } catch {
        cache = {};
    }

    if (cache[url]) {
        console.log("cached");
        return Response.json(cache[url]);
    }

    const response = await axios.get(url, {
        headers: {
            "User-Agent":
                "WikiScrapingTest/1.0 (educational use)",
        },
    });

    cache[url] = response.data;
    fs.writeFileSync("cache.json", JSON.stringify(cache, null, 2));
    return Response.json(response.data);
}

// let data = await fetchWikiSummary(url);

// console.log(data.extract);

//await new Promise(r => setTimeout(r, 1000));