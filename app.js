// Main Application
const App = {
    appContainer: null,

    init() {
        this.appContainer = document.getElementById('app');
        this.setupRoutes();
        Router.init();
    },

    setupRoutes() {
        Router.register('/', () => this.renderHome());
        Router.register('/search', (params) => this.renderSearch(params));
        Router.register('/movie', (id) => this.renderMovie(id));
        Router.register('/dow', (id) => this.renderDownload(id));
    },

    render(html) {
        this.appContainer.innerHTML = html;
    },

    // Home Page
    async renderHome() {
        let moviesHtml = '';

        if (CONFIG.comingsoon) {
            const upcomingData = await API.getUpcomingMovies();
            const movies = upcomingData.results || [];

            if (movies.length > 0) {
                moviesHtml = `
                    <h2 class="latest">Recently added movies</h2>
                    <div class="container">
                        <div class="result">
                            <div class="card-deck">
                                ${movies.map(movie => {
                    if (!movie.poster_path) return '';
                    const title = movie.title.length > 20 ? movie.title.substring(0, 20) + '...' : movie.title;
                    return `
                                        <div id="cardcss" class="card">
                                            <a href="#/movie/${movie.id}">
                                                <img class="card-img-top img-fluid" src="https://www.themoviedb.org/t/p/w220_and_h330_face${movie.poster_path}" alt="${movie.title}">
                                            </a>
                                            <div class="card-body">
                                                <p id="cardtextcss" class="card-text">${title}</p>
                                            </div>
                                            <a href="#/movie/${movie.id}" id="viewbook" class="btn moviebtn btn-sm">
                                                <i class="fas fa-eye"></i> View
                                            </a>
                                        </div>
                                    `;
                }).join('')}
                            </div>
                        </div>
                    </div>
                `;
            }
        }

        const html = `
            <div class="s006">
                <form id="searchForm">
                    <div id="dontfuck" class="switchform">
                        <p class="text-center">
                            <img src="/public/imgs/big_logo.png" style="max-width: 300px;" alt="Logo">
                        </p>
                        <fieldset>
                            <legend>Download any Movie for free</legend>
                            <p class="text-center sublegend">Just enter the name of the movie you want and click START button to get it for free</p>
                            <div class="inner-form">
                                <div class="input-field">
                                    <button class="btn-search" type="button">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                                            <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"></path>
                                        </svg>
                                    </button>
                                    <input name="q" id="q" type="text" placeholder="Movie Name">
                                </div>
                            </div>
                            <div class="suggestion-wrap">
                                <button id="searchBtn" type="submit">Start DownLoad</button>
                            </div>
                        </fieldset>
                    </div>
                </form>
            </div>
            ${moviesHtml}
        `;

        this.render(html);

        // Add search form handler
        document.getElementById('searchForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const query = document.getElementById('q').value;
            if (query) {
                Router.navigate(`/search?q=${encodeURIComponent(query)}`);
            }
        });
    },

    // Search Page
    async renderSearch(params) {
        const query = params.get('q');
        let content = '';

        if (query) {
            const data = await API.searchMovies(query);
            const movies = data.results || [];

            if (movies.length > 0) {
                content = `
                    <div class="card-deck">
                        ${movies.map(movie => {
                    if (!movie.poster_path) return '';
                    const title = movie.title.length > 20 ? movie.title.substring(0, 20) + '...' : movie.title;
                    return `
                                <div id="cardcss" class="card">
                                    <a href="#/movie/${movie.id}">
                                        <img class="card-img-top img-fluid" src="https://www.themoviedb.org/t/p/w220_and_h330_face${movie.poster_path}" alt="${movie.title}">
                                    </a>
                                    <div class="card-body">
                                        <p id="cardtextcss" class="card-text">${title}</p>
                                    </div>
                                    <a href="#/movie/${movie.id}" id="viewbook" class="btn moviebtn btn-sm">
                                        <i class="fas fa-eye"></i> View
                                    </a>
                                </div>
                            `;
                }).join('')}
                    </div>
                `;
            } else {
                content = `
                    <div class="s006">
                        <legend>No Movies Found !</legend>
                    </div>
                `;
            }
        } else {
            content = `
                <div class="s006">
                    <legend>Can you enter a movie name please !</legend>
                </div>
            `;
        }

        const html = `
            <div class="container">
                <div class="spaces"></div>
                <div class="result">
                    ${content}
                </div>
            </div>
        `;

        this.render(html);
    },

    // Movie Details Page
    async renderMovie(id) {
        const movie = await API.getMovie(id);

        if (!movie) {
            this.render(`
                <div class="s006">
                    <legend>No Movie Selected !</legend>
                </div>
            `);
            return;
        }

        const translationsData = await API.getMovieTranslations(id);
        const videosData = await API.getMovieVideos(id);

        const backdrop = movie.backdrop_path;
        const poster = `https://www.themoviedb.org/t/p/w600_and_h900_bestv2${movie.poster_path}`;
        const videoKey = videosData.results?.[0]?.key;

        let similarMoviesHtml = '';
        if (CONFIG.related) {
            const similarData = await API.getSimilarMovies(id);
            if (similarData.results?.length > 0) {
                similarMoviesHtml = `
                    <div class="breakspace"></div>
                    <h2 class="latest">Related movies</h2>
                    <div class="card-deck m-1">
                        ${similarData.results.map(movie => {
                    const title = movie.title.length > 20 ? movie.title.substring(0, 20) + '...' : movie.title;
                    return `
                                <div id="cardcss" class="card">
                                    <a href="#/movie/${movie.id}">
                                        <img class="card-img-top img-fluid" src="https://www.themoviedb.org/t/p/w220_and_h330_face${movie.poster_path}">
                                    </a>
                                    <div class="card-body">
                                        <p id="cardtextcss" class="card-text">${title}</p>
                                    </div>
                                    <a href="#/movie/${movie.id}" id="viewbook" class="btn moviebtn btn-sm">
                                        <i class="fas fa-eye"></i> View
                                    </a>
                                </div>
                            `;
                }).join('')}
                    </div>
                `;
            }
        }

        const html = `
            <style>
                .backdrop {
                    background-image: url();
                    -webkit-mask-image:-webkit-gradient(linear, left top, left bottom, from(rgba(0,0,0,0.3)), to(rgba(0,0,0,0)));
                    mask-image: linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0));
                    position: absolute;
                    max-width:100%;
                }
            </style>
            <img class="backdrop" src="https://www.themoviedb.org/t/p/w1920_and_h800_multi_faces${backdrop}">
            <div class="container">
                <div class="spaces"></div>
                <article class="mt-4 tmdbreskin">
                    <div class="row">
                        <div class="col-md-6">
                            <div class="tmdbimgholder">
                                <img src="${poster}">
                            </div>
                        </div>
                        <div class="col-md-6">
                            <h3 class="tmdbtitle">Watch ${movie.title} Online</h3>
                            <span class="fa fa-star checked"></span><span class="fa fa-star checked"></span><span class="fa fa-star checked"></span><span class="fa fa-star checked"></span><span class="fa fa-star checked"></span>
                            <span class="avlbl">Avalaible Now</span>
                            <span class="avlblfree mobile">[ FREE ]</span>
                            
                            <div class="tmdbdescript" id="movieDescription">
                                <div class="langselect">
                                    <b class="mobile">Select your </b>Language :
                                    <a onclick="changeLanguage('US')" style="cursor: pointer;"> <img src="/public/imgs/flags/US.png"> </a>
                                    <a onclick="changeLanguage('ES')" style="cursor: pointer;"> <img src="/public/imgs/flags/ES.png"> </a>
                                    <a onclick="changeLanguage('IT')" style="cursor: pointer;"> <img src="/public/imgs/flags/IT.png"> </a>
                                    <a onclick="changeLanguage('FR')" style="cursor: pointer;"> <img src="/public/imgs/flags/FR.png"> </a>
                                    <a onclick="changeLanguage('DE')" style="cursor: pointer;"> <img src="/public/imgs/flags/DE.png"> </a>
                                </div>
                                <p class="disp tmdbdescript" id="descriptionText"></p>
                            </div>
                            
                            <a href="#/dow/${id}" class="btn btn-outline-light mt-3 waves-effect btn-lg z-depth-0 btn-block">
                                <i class="fas fa-play"></i> Watch movie online <b class="langflag"> - EN </b>
                            </a>
                            
                            <button type="button" class="btn btn-dark video-btn btn-lg mt-3 btn-block" onclick="showTrailer('${videoKey}')">
                                <i class="fas fa-eye"></i> Watch Movie trailer
                            </button>
                            
                            <h2 class="downlinks">Download Links <b class="langflag"> - EN </b> Language</h2>
                            <div class="row">
                                <div class="col-md-6">
                                    <a class="btn btndown btn-lg btn-block mb-3 mt-3"><i class="fas fa-download"></i> SD Quality <b class="langflag"> - EN </b></a>
                                    <a class="btn btndown btn-lg btn-block mb-3"><i class="fas fa-download"></i> HQ Quality <b class="langflag"> - EN </b></a>
                                    <a class="btn btndown btn-lg btn-block"><i class="fas fa-download"></i> HD Quality <b class="langflag"> - EN </b></a>
                                </div>
                                <div class="col-md-6">
                                    <a class="btn btndown btn-lg btn-block mb-3 mt-3"><i class="fas fa-download"></i> HD Quality <b class="langflag"> - EN </b></a>
                                    <a class="btn btndown btn-lg btn-block mb-3"><i class="fas fa-download"></i> 4K Quality <b class="langflag"> - EN </b></a>
                                    <a class="btn btndown btn-lg btn-block mb-3"><i class="fas fa-download"></i> 8K Quality <b class="langflag"> - EN </b></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </article>
                
                ${similarMoviesHtml}
                
                <div class="spaces"></div>
            </div>
        `;

        this.render(html);

        // Initialize movie description with translations
        window.movieTranslations = translationsData.translations;
        window.changeLanguage('US');
    },

    // Download/Watch Page
    async renderDownload(id) {
        const movie = await API.getMovie(id);

        if (!movie) {
            this.render(`
                <div class="s006">
                    <legend>No Movie Selected !</legend>
                </div>
            `);
            return;
        }

        const backdrop = movie.backdrop_path;

        let similarMoviesHtml = '';
        if (CONFIG.related) {
            const similarData = await API.getSimilarMovies(id);
            if (similarData.results?.length > 0) {
                similarMoviesHtml = `
                    <div class="breakspace"></div>
                    <h2 class="latest">Related movies</h2>
                    <div class="card-deck m-1">
                        ${similarData.results.map(movie => {
                    const title = movie.title.length > 20 ? movie.title.substring(0, 20) + '...' : movie.title;
                    return `
                                <div id="cardcss" class="card">
                                    <a href="#/movie/${movie.id}">
                                        <img class="card-img-top img-fluid" src="https://www.themoviedb.org/t/p/w220_and_h330_face${movie.poster_path}">
                                    </a>
                                    <div class="card-body">
                                        <p id="cardtextcss" class="card-text">${title}</p>
                                    </div>
                                    <a href="#/movie/${movie.id}" id="viewbook" class="btn moviebtn btn-sm">
                                        <i class="fas fa-eye"></i> View
                                    </a>
                                </div>
                            `;
                }).join('')}
                    </div>
                `;
            }
        }

        const html = `
            <div class="container">
                <div class="spaces"></div>
                
                <div class="s006">
                    <video id="movieVideo" 
                           poster="https://www.themoviedb.org/t/p/w1920_and_h800_multi_faces${backdrop}"
                           controls
                           controlsList="nodownload"
                           style="margin-top: 30px; max-width: 100%; display: block;">
                        <source src="${CONFIG.video_mp4}" type="video/mp4">
                    </video>
                    <style>
                        video::-webkit-media-controls-time-display,
                        video::-webkit-media-controls-time-remaining-display,
                        video::-webkit-media-controls-timeline {display: none;}
                    </style>
                </div>
                
                ${similarMoviesHtml}
            </div>
        `;

        this.render(html);

        // Setup video player with CPA lock
        setTimeout(() => {
            const video = document.getElementById('movieVideo');
            if (video) {
                video.addEventListener('timeupdate', function handleTimeUpdate() {
                    if (video.currentTime >= CONFIG.pause_time) {
                        // Trigger CPA Locker
                        if (typeof window.CPABuildLock === 'function') {
                            window.CPABuildLock();
                        } else {
                            console.log('CPABuildLock not found');
                        }
                        video.pause();
                        video.removeEventListener('timeupdate', handleTimeUpdate);
                    }
                });
            }
        }, 100);

        // Load CPA Build scripts
        this.loadCPAScripts();
    },

    loadCPAScripts() {
        // Remove old scripts if they exist
        const oldSettings = document.getElementById('cpa-settings-script');
        const oldCPA = document.getElementById('cpa-script');
        if (oldSettings) oldSettings.remove();
        if (oldCPA) oldCPA.remove();

        // Add CPA settings
        const settingsScript = document.createElement('script');
        settingsScript.id = 'cpa-settings-script';
        settingsScript.innerHTML = `var CPABUILDSETTINGS={"it":"${CONFIG.adbluemedia_it}","key":"${CONFIG.adbluemedia_key}"};`;
        document.body.appendChild(settingsScript);

        // Add CPA script
        const cpaScript = document.createElement('script');
        cpaScript.id = 'cpa-script';
        cpaScript.src = 'https://d1xv7hxes9rviq.cloudfront.net/2a613d7.js';
        document.body.appendChild(cpaScript);
    }
};

// Global helper functions
window.changeLanguage = function (iso) {
    const translations = window.movieTranslations || [];
    const currentTranslation = translations.find(t => t.iso_3166_1 === iso) ||
        translations.find(t => t.iso_3166_1 === 'US') ||
        translations[0];

    const description = currentTranslation?.data?.overview || 'No description available.';
    const shortDesc = description.length > 240 ? description.substring(0, 240) + '...' : description;

    const descText = document.getElementById('descriptionText');
    if (descText) {
        descText.textContent = shortDesc;
    }

    // Update flag text
    const flagTexts = document.querySelectorAll('.langflag');
    flagTexts.forEach(el => {
        el.innerHTML = ` - ${iso === 'US' ? 'EN' : iso}`;
    });
};

window.showTrailer = function (videoKey) {
    const iframe = document.getElementById('trailerIframe');
    if (iframe && videoKey) {
        iframe.src = `https://www.youtube.com/embed/${videoKey}`;
        $('#trailerModal').modal('show');
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
