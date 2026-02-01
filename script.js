
function botones(lucky)
{
    if(lucky.value == 1)
    {
        let searchValue = document.getElementById("search").value;
        window.location.href = "https://google.com/search?q=" + encodeURIComponent(searchValue) + "&btnI=I%27m+Feeling+Lucky";
    }
}