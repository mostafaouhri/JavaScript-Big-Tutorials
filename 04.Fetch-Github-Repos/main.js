// main variables
let theInput = document.querySelector('.get-repos input'),
    getButton = document.querySelector('.get-repos .get-btn'),
    reposData = document.querySelector('.show-data');

getButton.onclick = function () {
    getRepos();
};

// get repos function 
function getRepos() {
    if (theInput.value === '') {
        reposData.innerHTML = "<span> Please Write Github Username </span> ";
    } else {
        fetch(`https://api.github.com/users/${theInput.value}/repos`)
            .then((response) => {
                return response.json();
            })
            .then((repositories) => {
                // empty the container 
                reposData.innerHTML = '';

                // loop on repositories
                repositories.forEach(repo => {
                    // create the main div elememnt
                    let mainDiv = document.createElement('div'),
                        repoName = document.createTextNode(repo.name);
                    mainDiv.append(repoName);
                    mainDiv.className = 'repo-box';

                    // create repo URL Anchor
                    let theUrl = document.createElement('a'),
                        theUrlText = document.createTextNode("visit");
                    theUrl.append(theUrlText);
                    // add the hyperText reference "href"
                    theUrl.href = `https://github.com/${theInput.value}/${repo.name}`;
                    // set attribute blank
                    theUrl.setAttribute('target', '_blank');
                    mainDiv.append(theUrl);

                    // add stars
                    let stars = document.createElement('span'),
                        starstxt = document.createTextNode(`stars: ${repo.stargazers_count}`);
                    stars.append(starstxt);
                    mainDiv.append(stars);

                    reposData.append(mainDiv);
                });
            });
    };
};