const { expect } = require('@playwright/test');

class HomePage {

    constructor(page) {

        this.page = page;

        // -----------------------------------------------
        // -------    Home Page Locators    -----------
        // -----------------------------------------------

        // Page headings
        this.pageHeading = page.locator('h1');

        // HomePage Logo
        this.homePageLogo = page.locator('.navbar-brand');

        // Banner Image
        this.bannerImage = page.getByAltText('Banner');

        // Home Link
        this.homeLink = page.getByTestId('nav-home');

        // Categories Dropdown
        this.categoriesDropdown = page.getByTestId('nav-categories');

        // Categories Dropdown Options 
        this.categoriesDropdownOptions = page.locator(
            'ul[aria-label="nav-categories"] a.dropdown-item')

        // Categories Dropdown Options Indiviually
        this.handToolsLink = page.getByTestId('nav-hand-tools');
        this.powerToolsLink = page.getByTestId('nav-power-tools');
        this.otherLink = page.getByTestId('nav-other');
        this.specialToolsLink = page.getByTestId('nav-special-tools');
        this.rentalsLink = page.getByTestId('nav-rentals');

        //  Categories Heading Individually
        this.handToolsHeading = page.getByRole('heading', { name: 'Hand Tools' });
        this.powerToolsHeading = page.getByRole('heading', { name: 'Power Tools' });
        this.otherHeading = page.getByRole('heading', { name: 'Other' });
        this.specialToolsHeading = page.getByRole('heading', { name: 'Special Tools' });
        this.rentalsHeading = page.getByRole('heading', { name: 'Rentals' });


        // Contact Link
        this.contactLink = page.getByTestId('nav-contact');

        // SignIn Link
        this.signInLink = page.getByTestId('nav-sign-in');

        // Language Dropdown
        this.languageDropdown = page.getByTestId('language-select');

        // Language options
        this.languageOptions = page.locator('#dropdown-animated a[data-test^="lang-"]');

        // Language Dropdown Options Indiviually
        this.germanLanguage = page.getByTestId('lang-de');
        this.greekLanguage = page.getByTestId('lang-el');
        this.englishLanguage = page.getByTestId('lang-en');
        this.spanishLanguage = page.getByTestId('lang-es');
        this.frenchLanguage = page.getByTestId('lang-fr');
        this.dutchLanguage = page.getByTestId('lang-nl');
        this.turkishLanguage = page.getByTestId('lang-tr');

        // Globe Icon
        this.globeIcon = page.locator('svg[data-icon="globe"]');

        // Filters Section
        this.filtersSection = page.getByTestId('filters');

        // Sort Heading and Sort Icon
        this.sortHeading = page.locator('#filters h4').filter({ hasText: 'Sort' });
        this.sortIcon = this.sortHeading.locator('svg[data-icon="arrows-up-down"]');

        // Sort Dropdown
        this.sortDropdown = page.getByTestId('sort');
        this.sortDropdownOptions = this.sortDropdown.locator('option');

        // Price Range Heading and Price Range Icon
        this.priceRangeHeading = page.getByRole('heading', { name: 'Price Range' });
        this.priceRangeIcon = this.priceRangeHeading.locator('svg[data-icon="arrows-left-right"]');

        // Price Range
        this.priceRangeSlider = page.locator('ngx-slider');
        this.minPriceSlider = page.locator('.ngx-slider-pointer-min');
        this.maxPriceSlider = page.locator('.ngx-slider-pointer-max');

        // Search Section Heading and Search Icon
        this.searchHeading = page.getByRole('heading', { name: 'Search' });
        this.searchIcon = this.searchHeading.locator('svg[data-icon="magnifying-glass"]');

        // Search Section
        this.searchInput = page.getByTestId('search-query');
        this.searchSubmitButton = page.getByTestId('search-submit');
        this.searchResetButton = page.getByTestId('search-reset');

        // Filters Section
        this.filterHeading = page.getByRole('heading', { name: 'Filters' });
        this.filterIcon = this.filterHeading.locator('svg[data-icon="filter"]');

        // Categories Section
        this.categoriesSectionHeading = page.getByRole('heading', { name: 'By category:' });

        this.categoryCheckboxes = page.locator(
            '#filters input[name="category_id"]'
        );

        // Parent categories 

        this.handTools = page.getByRole('checkbox', {
            name: 'Hand Tools',
            exact: true
        });

        this.powerTools = page.getByRole('checkbox', {
            name: 'Power Tools',
            exact: true
        });

        this.otherCategory = page.getByRole('checkbox', {
            name: 'Other',
            exact: true
        });

        // Hand Tools subcategories

        this.hammer = page.getByRole('checkbox', {
            name: 'Hammer',
            exact: true
        });

        this.hammerCheckbox = this.page.getByTestId(
            'category-01M4AP1JRR05RG48MAJ4Y1SZCN'
        );


        this.handSaw = page.getByRole('checkbox', {
            name: 'Hand Saw',
            exact: true
        });

        this.wrench = page.getByRole('checkbox', {
            name: 'Wrench',
            exact: true
        });

        this.screwdriver = page.getByRole('checkbox', {
            name: 'Screwdriver',
            exact: true
        });

        this.pliers = page.getByRole('checkbox', {
            name: 'Pliers',
            exact: true
        });

        this.chisels = page.getByRole('checkbox', {
            name: 'Chisels',
            exact: true
        });

        this.measures = page.getByRole('checkbox', {
            name: 'Measures',
            exact: true
        });

        // Power Tools subcategories

        this.grinder = page.getByRole('checkbox', {
            name: 'Grinder',
            exact: true
        });

        this.sander = page.getByRole('checkbox', {
            name: 'Sander',
            exact: true
        });

        this.saw = page.getByRole('checkbox', {
            name: 'Saw',
            exact: true
        });

        this.drill = page.getByRole('checkbox', {
            name: 'Drill',
            exact: true
        });

        // Other subcategories

        this.toolBelts = page.getByRole('checkbox', {
            name: 'Tool Belts',
            exact: true
        });

        this.storageSolutions = page.getByRole('checkbox', {
            name: 'Storage Solutions',
            exact: true
        });

        this.workbench = page.getByRole('checkbox', {
            name: 'Workbench',
            exact: true
        });

        this.safetyGear = page.getByRole('checkbox', {
            name: 'Safety Gear',
            exact: true
        });

        this.fasteners = page.getByRole('checkbox', {
            name: 'Fasteners',
            exact: true
        });


        // Brand Section

        this.brandSectionHeading = page.getByRole('heading', { name: 'By brand:' });

        this.brandCheckboxes = page.locator(
            '#filters input[name="brand_id"]'
        );

        // Brand categories 

        this.forgeFlexTools = page.getByRole('checkbox', {
            name: 'ForgeFlex Tools',
            exact: true
        });

        this.mightyCraftHardware = page.getByRole('checkbox', {
            name: 'MightyCraft Hardware',
            exact: true
        });

        // Sustainability Section

        this.sustainabilitySectionHeading = page.getByRole('heading', { name: 'Sustainability:' });

        this.sustainabilityCheckboxes = page.locator(
            '#filters input[name="eco_friendly"]'
        );

        // Brand categories 

        this.ecoFriendlyProducts = page.getByRole('checkbox', {
            name: ' Show only eco-friendly products',
            exact: true
        });

        // Pagination Section

        this.pagination = this.page.locator('.pagination');

        this.paginationPages = this.pagination.locator(
            'button[aria-label^="Page-"]'
        );

        this.firstPage = this.pagination.locator(
            'button[aria-label="Page-1"]'
        );

        this.paginationPageItems = this.paginationPages.locator('..');

        this.previousPage = page.getByTestId('pagination-prev');
        this.previousPageItem = this.previousPage.locator('..');

        this.nextPage = page.getByTestId('pagination-next');
        this.nextPageItem = this.nextPage.locator('..');



        // Product Cards Section

        this.productCards = page.locator('a[data-test^="product-"]');

        this.productNames = page.getByTestId('product-name');
        this.productPrices = page.getByTestId('product-price');
        this.co2Ratings = page.getByTestId('co2-rating-badge').locator('.co2-letter.active');
        this.compareButtons = page.getByTestId('compare-btn');

        this.productImages = page.locator(
            'a[data-test^="product-"] img.card-img-top'
        );
















    }

    // Navigation to Home Page
    // ----------------------------

    async goto() {
        await this.page.goto('https://practicesoftwaretesting.com/');
    }

    // page Validations
    // ----------------------

    // --HomePageLogo Validation--

    async verifyHomePageLogo() {
        await expect(this.homePageLogo).toBeVisible();
        await expect(this.homePageLogo).toHaveAttribute('title', 'Practice Software Testing - Toolshop');
    }

    // --BannerImage Validation--

    async verifyBannerImage() {
        await expect(this.bannerImage).toBeVisible();
        await expect(this.bannerImage).toHaveAttribute(
            'src',
            '../assets/img/barn-2400x1600.avif'
        );
    }

    // --Home Link Validation--

    async verifyHomeLink() {
        await expect(this.homeLink).toBeVisible();
        await expect(this.homeLink).toHaveText('Home');
        await expect(this.homeLink).toHaveAttribute('href', '/');
    }

    async verifyHomeLinkNavigation() {
        await this.homeLink.click();
        await expect(this.page).toHaveURL('https://practicesoftwaretesting.com/');
    }

    //--- Categories Dropdown Validation--

    async verifyCategoriesDropdown() {
        await expect(this.categoriesDropdown).toBeVisible();
        await expect(this.categoriesDropdown).toHaveText('Categories');
    }

    //--- Categories Dropdown Expanded-- 

    async verifyCategoriesDropdownExpanded() {
        await this.categoriesDropdown.click();
        await expect(this.categoriesDropdown).toHaveAttribute('aria-expanded', 'true');

    }

    // --Categories Dropdown Options---

    // --Categories Dropdown Options Visibility And Attributes--

    async verifyCategoriesOptionsVisibilityAndAttributes() {

        await expect(this.handToolsLink).toBeVisible();
        await expect(this.handToolsLink).toHaveText('Hand Tools');
        await expect(this.handToolsLink).toHaveAttribute('href', '/category/hand-tools');

        await expect(this.powerToolsLink).toBeVisible();
        await expect(this.powerToolsLink).toHaveText('Power Tools');
        await expect(this.powerToolsLink).toHaveAttribute('href', '/category/power-tools');

        await expect(this.otherLink).toBeVisible();
        await expect(this.otherLink).toHaveText('Other');
        await expect(this.otherLink).toHaveAttribute('href', '/category/other');

        await expect(this.specialToolsLink).toBeVisible();
        await expect(this.specialToolsLink).toHaveText('Special Tools');
        await expect(this.specialToolsLink).toHaveAttribute('href', '/category/special-tools');

        await expect(this.rentalsLink).toBeVisible();
        await expect(this.rentalsLink).toHaveText('Rentals');
        await expect(this.rentalsLink).toHaveAttribute('href', '/rentals');


    }

    // --Categories Dropdown Options Count--

    async verifyCategoryOptionsCount() {
        await this.categoriesDropdown.click();

        await expect(this.categoriesDropdownOptions).toHaveCount(5);
    }

    // --Categories Dropdown Options Text--

    async verifyCategoryOptionsText() {
        await this.categoriesDropdown.click();

        await expect(this.categoriesDropdownOptions).toHaveText([
            'Hand Tools',
            'Power Tools',
            'Other',
            'Special Tools',
            'Rentals'

        ]);
    }

    // --Categories Dropdown Options Link Navigations--

    // 1.HandTools Link Navigation

    async verifyHandToolsLinkNavigation() {
        await this.categoriesDropdown.click();
        await this.handToolsLink.click();
        await expect(this.page).toHaveURL('https://practicesoftwaretesting.com/category/hand-tools');

        await expect(this.handToolsHeading).toBeVisible();
        await expect(this.handToolsHeading).toHaveText('Category: Hand Tools');

        await expect(this.handTools).toBeVisible();

        await expect(this.hammer).toBeVisible();
        await expect(this.handSaw).toBeVisible();
        await expect(this.wrench).toBeVisible();
        await expect(this.screwdriver).toBeVisible();
        await expect(this.pliers).toBeVisible();
        await expect(this.chisels).toBeVisible();
        await expect(this.measures).toBeVisible();

    }

    // --Hammer Category Filter--

    async verifyHammerCategoryFilter() {

        const firstProductBeforeFilter =
            await this.productNames.first().textContent();

        await this.hammerCheckbox.check();

        await expect(this.hammerCheckbox).toBeChecked();

        // Verify that the filtered products contain Hammer
        await expect(this.productNames.first()).toContainText(/hammer/i);

        const productNames = await this.productNames.allTextContents();

        expect(productNames.length).toBeGreaterThan(0);

        for (const productName of productNames) {
            expect(productName.toLowerCase()).toContain('hammer');
        }
    }

    // 2.PowerTools Link Navigation

    async verifyPowerToolsLinkNavigation() {
        await this.categoriesDropdown.click();
        await this.powerToolsLink.click();
        await expect(this.page).toHaveURL('https://practicesoftwaretesting.com/category/power-tools');
        await expect(this.powerToolsHeading).toBeVisible();
    }

    // 3.Other Link Navigation

    async verifyOtherLinkNavigation() {
        await this.categoriesDropdown.click();
        await this.otherLink.click();
        await expect(this.page).toHaveURL('https://practicesoftwaretesting.com/category/other');
        await expect(this.otherHeading).toBeVisible();
    }

    // 4.SpecialTools Link Navigation

    async verifySpecialToolsLinkNavigation() {
        await this.categoriesDropdown.click();
        await this.specialToolsLink.click();
        await expect(this.page).toHaveURL('https://practicesoftwaretesting.com/category/special-tools');
        await expect(this.specialToolsHeading).toBeVisible();
    }

    // 5.Rentals Link Navigation

    async verifyRentalsLinkNavigation() {
        await this.categoriesDropdown.click();
        await this.rentalsLink.click();
        await expect(this.page).toHaveURL('https://practicesoftwaretesting.com/rentals');
        await expect(this.rentalsHeading).toBeVisible();
    }

    // --Contact Link Validation--

    async verifyContactLink() {
        await expect(this.contactLink).toBeVisible();
        await expect(this.contactLink).toHaveText('Contact');
        await expect(this.contactLink).toHaveAttribute('href', '/contact');
    }

    async verifyContactLinkNavigation() {
        await this.contactLink.click();
        await expect(this.page).toHaveURL('https://practicesoftwaretesting.com/contact');
    }

    // --SignIn Link Validation--

    async verifySignInLink() {
        await expect(this.signInLink).toBeVisible();
        await expect(this.signInLink).toHaveText('Sign in');
        await expect(this.signInLink).toHaveAttribute('href', '/auth/login');
    }

    async verifySignInLinkNavigation() {
        await this.signInLink.click();
        await expect(this.page).toHaveURL('https://practicesoftwaretesting.com/auth/login');
    }

    // --Globe Icon Validation--

    async verifyGlobeIcon() {
        await expect(this.globeIcon).toBeVisible();
        await expect(this.globeIcon).toHaveAttribute('data-icon', 'globe');
        await expect(this.globeIcon).toHaveAttribute('aria-hidden', 'true');
    }

    // --Language Dropdown--

    async verifyLanguageDropdown() {
        await expect(this.languageDropdown).toBeVisible();
        await expect(this.languageDropdown).toHaveAttribute('aria-label', 'Select language');
        await expect(this.languageDropdown).toContainText('EN');
    }

    // ---Language Dropdown Options Validation--

    async verifyLanguageDropdownOptions() {
        await this.languageDropdown.click();

        await expect(this.languageDropdown)
            .toHaveAttribute('aria-expanded', 'true');

        await expect(this.germanLanguage).toBeVisible();
        await expect(this.germanLanguage).toHaveText('DE');

        await expect(this.greekLanguage).toBeVisible();
        await expect(this.greekLanguage).toHaveText('EL');

        await expect(this.englishLanguage).toBeVisible();
        await expect(this.englishLanguage).toHaveText('EN');

        await expect(this.spanishLanguage).toBeVisible();
        await expect(this.spanishLanguage).toHaveText('ES');

        await expect(this.frenchLanguage).toBeVisible();
        await expect(this.frenchLanguage).toHaveText('FR');

        await expect(this.dutchLanguage).toBeVisible();
        await expect(this.dutchLanguage).toHaveText('NL');

        await expect(this.turkishLanguage).toBeVisible();
        await expect(this.turkishLanguage).toHaveText('TR');
    }

    //---Language Options Count And Text--

    async verifyLanguageOptionsCountAndText() {
        await this.languageDropdown.click();

        await expect(this.languageDropdown).toHaveAttribute(
            'aria-expanded', 'true'
        );

        await expect(this.languageOptions).toHaveCount(7);

        await expect(this.languageOptions).toHaveText([
            'DE',
            'EL',
            'EN',
            'ES',
            'FR',
            'NL',
            'TR'
        ]);
    }


    //-- Select French Language--

    async selectFrenchLanguage() {
        await this.languageDropdown.click();

        await expect(this.frenchLanguage).toBeVisible();

        await this.frenchLanguage.click();

        await expect(this.languageDropdown).toContainText('FR');
    }

    // Verify French language is selected

    async verifyFrenchLanguageSelected() {
        await expect(this.languageDropdown).toContainText('FR');
    }


    // --Verify French Page Content--

    async verifyFrenchPageContent(expectedHeading) {
        await expect(this.pageHeading).toBeVisible();
        await expect(this.pageHeading).toHaveText(expectedHeading);
    }

    // Verify common navigation is translated

    async verifyFrenchNavigation() {
        await expect(this.homeLink).toHaveText('Accueil');
    }


    //--Sort Heading and Sort Icon--

    async verifySortHeadingAndIcon() {
        await expect(this.sortHeading).toBeVisible();
        await expect(this.sortHeading).toContainText('Sort');

        await expect(this.sortIcon).toBeVisible();
        await expect(this.sortIcon).toHaveAttribute('data-icon', 'arrows-up-down');
        await expect(this.sortIcon).toHaveAttribute('aria-hidden', 'true');
    }

    // --Sort Dropdown Validation--

    async verifySortDropdown() {
        await expect(this.sortDropdown).toBeVisible();
        await expect(this.sortDropdown).toHaveAttribute('aria-label', 'sort');
    }

    // --Sort Dropdown Options Validation--

    async verifySortDropdownOptions() {
        const expectedOptions = [
            '',
            'Name (A - Z)',
            'Name (Z - A)',
            'Price (High - Low)',
            'Price (Low - High)',
            'CO₂ Rating (A - E)',
            'CO₂ Rating (E - A)'
        ];

        await expect(this.sortDropdown).toBeVisible();

        await expect(this.sortDropdownOptions).toHaveCount(
            expectedOptions.length
        );

        for (let i = 0; i < expectedOptions.length; i++) {
            await expect(this.sortDropdownOptions.nth(i))
                .toHaveText(expectedOptions[i]);
        }
    }




    // =====================================================
    //              SORT VALIDATION
    // =====================================================


    // Check whether Next button is disabled
    async isNextPageDisabled() {
        return await this.nextPageItem.evaluate(
            element => element.classList.contains('disabled')
        );
    }


    // Get all product names across all pages

    async getAllProductNames() {
        const allNames = [];

        for (let pageNumber = 1; pageNumber <= 5; pageNumber++) {

            const pageButton = this.pagination.locator(
                `button[aria-label="Page-${pageNumber}"]`
            );

            // Store the first product currently displayed
            const firstProductBeforeClick =
                await this.productNames.first().textContent();

            await pageButton.click();

            // Wait for product list to change
            if (pageNumber > 1) {
                await expect(this.productNames.first())
                    .not.toHaveText(firstProductBeforeClick);
            }

            const names = await this.productNames.allTextContents();

            allNames.push(
                ...names.map(name => name.trim())
            );
        }

        return allNames;
    }


    // Get all product prices across all pages
    async getAllProductPrices() {
        const allPrices = [];

        for (let pageNumber = 1; pageNumber <= 5; pageNumber++) {

            const pageButton = this.pagination.locator(
                `button[aria-label="Page-${pageNumber}"]`
            );

            await pageButton.click();

            // Wait for product list to change
            if (pageNumber > 1) {
                await expect(this.productPrices.first())
                    .not.toHaveText(firstProductBeforeClick);

                const prices = await this.productPrices.allTextContents();

                allPrices.push(
                    ...prices.map(price =>
                        parseFloat(price.replace('$', '').trim())
                    )
                );
            }

            return allPrices;
        }

    }
    // Get all CO2 ratings across all pages
    async getAllCO2Ratings() {
        const allRatings = [];

        for (let pageNumber = 1; pageNumber <= 5; pageNumber++) {

            const pageButton = this.pagination.locator(
                `button[aria-label="Page-${pageNumber}"]`
            );

            await pageButton.click();

            // Wait for product list to change
            if (pageNumber > 1) {
                await expect(this.product.first())
                    .not.toHaveText(firstProductBeforeClick);

                const ratings = await this.co2Ratings.allTextContents();

                allRatings.push(
                    ...ratings.map(rating => rating.trim())
                );
            }

            return allRatings;
        }
    }


    // -----------------------------------------------------
    // Name A - Z
    // -----------------------------------------------------

    async verifyNameAscending() {

        await this.sortDropdown.selectOption('name,asc');

        const actualNames = await this.getAllProductNames();

        const expectedNames = [...actualNames].sort((a, b) =>
            a.localeCompare(b)
        );

        expect(actualNames).toEqual(expectedNames);
    }


    // -----------------------------------------------------
    // Name Z - A
    // -----------------------------------------------------

    async verifyNameDescending() {

        await this.sortDropdown.selectOption('name,desc');

        const actualNames = await this.getAllProductNames();

        const expectedNames = [...actualNames].sort((a, b) =>
            b.localeCompare(a)
        );

        expect(actualNames).toEqual(expectedNames);
    }


    // -----------------------------------------------------
    // Price Low - High
    // -----------------------------------------------------

    async verifyPriceAscending() {

        await this.sortDropdown.selectOption('price,asc');

        const actualPrices = await this.getAllProductPrices();

        const expectedPrices = [...actualPrices].sort(
            (a, b) => a - b
        );

        expect(actualPrices).toEqual(expectedPrices);
    }


    // -----------------------------------------------------
    // Price High - Low
    // -----------------------------------------------------

    async verifyPriceDescending() {

        await this.sortDropdown.selectOption('price,desc');

        const actualPrices = await this.getAllProductPrices();

        const expectedPrices = [...actualPrices].sort(
            (a, b) => b - a
        );

        expect(actualPrices).toEqual(expectedPrices);
    }


    // -----------------------------------------------------
    // CO2 Rating A - E
    // -----------------------------------------------------

    async verifyCO2Ascending() {

        await this.sortDropdown.selectOption('co2_rating,asc');

        const actualRatings = await this.getAllCO2Ratings();

        const ratingValue = {
            A: 1,
            B: 2,
            C: 3,
            D: 4,
            E: 5
        };

        const actualValues = actualRatings.map(
            rating => ratingValue[rating]
        );

        const expectedValues = [...actualValues].sort(
            (a, b) => a - b
        );

        expect(actualValues).toEqual(expectedValues);
    }


    // -----------------------------------------------------
    // CO2 Rating E - A
    // -----------------------------------------------------

    async verifyCO2Descending() {

        await this.sortDropdown.selectOption('co2_rating,desc');

        const actualRatings = await this.getAllCO2Ratings();

        const ratingValue = {
            A: 1,
            B: 2,
            C: 3,
            D: 4,
            E: 5
        };

        const actualValues = actualRatings.map(
            rating => ratingValue[rating]
        );

        const expectedValues = [...actualValues].sort(
            (a, b) => b - a
        );

        expect(actualValues).toEqual(expectedValues);
    }



    // --Sort Dropdown Options Count And Text Validation--

    async verifySortDropdownOptionsCountAndText() {

        await expect(this.sortDropdownOptions).toHaveCount(7);

        await expect(this.sortDropdownOptions).toHaveText([

            '',
            'Name (A - Z)',
            'Name (Z - A)',
            'Price (High - Low)',
            'Price (Low - High)',
            'CO₂ Rating (A - E)',
            'CO₂ Rating (E - A)'
        ]);

    }

    // --Price Range Heading and Price Range Icon--

    async verifyPriceRangeHeadingAndIcon() {
        await expect(this.priceRangeHeading).toBeVisible();
        await expect(this.priceRangeHeading).toContainText('Price Range');

        await expect(this.priceRangeIcon).toBeVisible();
        await expect(this.priceRangeIcon).toHaveAttribute('data-icon', 'arrows-left-right');
        await expect(this.priceRangeIcon).toHaveAttribute('aria-hidden', 'true');
    }

    // --Price Range Slider Validation--

    async verifyPriceRangeSlider() {
        await expect(this.priceRangeSlider).toBeVisible();

        await expect(this.minPriceSlider).toBeVisible();
        await expect(this.maxPriceSlider).toBeVisible();

        await expect(this.minPriceSlider)
            .toHaveAttribute('aria-valuemin', '0');

        await expect(this.minPriceSlider)
            .toHaveAttribute('aria-valuemax', '200');

        await expect(this.minPriceSlider)
            .toHaveAttribute('aria-valuenow', '1');

        await expect(this.maxPriceSlider)
            .toHaveAttribute('aria-valuenow', '100');
    }

    // --Adjust Minimum Price--

    async adjustMinimumPrice() {
        await this.minPriceSlider.focus();
        await this.minPriceSlider.press('ArrowRight');
    }

    // --Verify Products Match Price Range--

    async verifyProductsMatchPriceRange(minPrice, maxPrice) {

        await expect(this.minPriceSlider)
            .toHaveAttribute('aria-valuenow', String(minPrice));

        await expect(this.maxPriceSlider)
            .toHaveAttribute('aria-valuenow', String(maxPrice));

        await expect(this.productPrices.first()).toBeVisible();

        const prices = await this.productPrices.allTextContents();

        for (const priceText of prices) {

            const price = parseFloat(
                priceText.replace(/[^0-9.]/g, '')
            );

            expect(price).toBeGreaterThanOrEqual(minPrice);
            expect(price).toBeLessThanOrEqual(maxPrice);
        }
    }
    // Search Section Heading and Search Icon

    async verifySearchHeadingAndIcon() {
        await expect(this.searchHeading).toBeVisible();
        await expect(this.searchHeading).toContainText('Search');

        await expect(this.searchIcon).toBeVisible();
        await expect(this.searchIcon).toHaveAttribute('data-icon', 'magnifying-glass');
        await expect(this.searchIcon).toHaveAttribute('aria-hidden', 'true');
    }

    // Search Section Validation

    async verifySearchSection() {
        await expect(this.searchInput).toBeVisible();
        await expect(this.searchInput).toHaveAttribute('placeholder', 'Search');
        await expect(this.searchInput).toHaveAttribute('type', 'text');

        await expect(this.searchSubmitButton).toBeVisible();
        await expect(this.searchSubmitButton).toHaveText('Search');

        await expect(this.searchResetButton).toBeVisible();
        await expect(this.searchResetButton).toHaveText('X');
    }

    // Enter search text
    async enterSearchText(searchText) {
        await this.searchInput.fill(searchText);
    }

    // Click search button
    async clickSearchButton() {
        await this.searchSubmitButton.click();
    }

    // Search for a product
    async searchProduct(searchText) {
        await this.enterSearchText(searchText);
        await this.clickSearchButton();
    }

    // Verify search input value
    async getSearchInputValue() {
        return await this.searchInput.inputValue();
    }

    // Get product names
    async getProductNames() {
        return await this.productNames.allTextContents();
    }

    // Click reset button
    async resetSearch() {
        await this.searchResetButton.click();
    }

    // Filters Section Heading and Icon Validation

    async verifyFiltersHeadingAndIcon() {
        await expect(this.filterHeading).toBeVisible();
        await expect(this.filterHeading).toContainText('Filters');

        await expect(this.filterIcon).toBeVisible();
        await expect(this.filterIcon).toHaveAttribute('data-icon', 'filter');
        await expect(this.filterIcon).toHaveAttribute('aria-hidden', 'true');
    }

    // Categories Section Heading

    async verifyCategoriesSectionHeading() {
        await expect(this.categoriesSectionHeading).toBeVisible();
        await expect(this.categoriesSectionHeading).toHaveText('By category:');

    }

    // Categories Section Checkboxes Validation

    async verifyCategoryCheckboxesVisibility() {
        await expect(this.categoryCheckboxes).toHaveCount(19);

        await expect(this.handTools).toBeVisible();
        await expect(this.powerTools).toBeVisible();
        await expect(this.otherCategory).toBeVisible();

        await expect(this.hammer).toBeVisible();
        await expect(this.handSaw).toBeVisible();
        await expect(this.wrench).toBeVisible();
        await expect(this.screwdriver).toBeVisible();
        await expect(this.pliers).toBeVisible();
        await expect(this.chisels).toBeVisible();
        await expect(this.measures).toBeVisible();

        await expect(this.grinder).toBeVisible();
        await expect(this.sander).toBeVisible();
        await expect(this.saw).toBeVisible();
        await expect(this.drill).toBeVisible();

        await expect(this.toolBelts).toBeVisible();
        await expect(this.storageSolutions).toBeVisible();
        await expect(this.workbench).toBeVisible();
        await expect(this.safetyGear).toBeVisible();
        await expect(this.fasteners).toBeVisible();
    }

    // Categories Section Checkboxes Text and Initial Unchecked State Validation

    async verifyCategoryCheckboxes() {
        const expectedCategories = [
            'Hand Tools',
            'Power Tools',
            'Other',
            'Hammer',
            'Hand Saw',
            'Wrench',
            'Screwdriver',
            'Pliers',
            'Chisels',
            'Measures',
            'Grinder',
            'Sander',
            'Saw',
            'Drill',
            'Tool Belts',
            'Storage Solutions',
            'Workbench',
            'Safety Gear',
            'Fasteners'
        ];

        await expect(this.categoryCheckboxes).toHaveCount(expectedCategories.length);

        for (let i = 0; i < expectedCategories.length; i++) {
            const checkbox = this.categoryCheckboxes.nth(i);

            await expect(checkbox).toBeVisible();

            await expect(checkbox).not.toBeChecked();

        }

    }

    // Get displayed product names

    async getDisplayedProductNames() {

        return await this.productNames.allTextContents();

    }

    // Verify product results against expected products

    async verifyProductResults(expectedProducts) {

        const actualProducts = await this.getDisplayedProductNames();

        expect(actualProducts.length).toBe(expectedProducts.length);

        expect(actualProducts).toEqual(
            expect.arrayContaining(expectedProducts)
        );

    }

    // Verify Hammer Category Filter

    async verifyHammerCategoryFilter() {

        await this.hammer.check();

        await expect(this.hammer).toBeChecked();

        await expect(this.productNames.first())
            .toContainText(/hammer/i);

    }

    // Verify Wrench Category Filter

    async verifyWrenchCategoryFilter() {

        await this.wrench.check();

        await expect(this.wrench).toBeChecked();

        await expect(this.productNames.first())
            .toContainText(/wrench/i);


    }

    // Verify Multiple Category Filters

    async verifyMultipleCategoryFilters() {

        await this.hammer.check();

        await expect(this.hammer).toBeChecked();

        await expect(this.productNames.first())
            .toContainText(/hammer/i);

        await this.wrench.check();

        await expect(this.wrench).toBeChecked();

        // Verify both category products are displayed

        await expect(this.productNames.filter({
            hasText: /hammer/i
        }).first()).toBeVisible();

        await expect(this.productNames.filter({
            hasText: /wrench/i
        }).first()).toBeVisible();

    }

    // Verify Three Category Filters
    async verifyThreeCategoryFilters() {

        await this.hammer.check();
        await this.wrench.check();
        await this.drill.check();

        // Verify all three checkboxes
        await expect(this.hammer).toBeChecked();
        await expect(this.wrench).toBeChecked();
        await expect(this.drill).toBeChecked();

        let hammerFound = false;
        let wrenchFound = false;
        let drillFound = false;

        while (true) {

            // Wait until at least one product is displayed
            await expect(this.productNames.first()).toBeVisible();

            // Get product names from current page
            const productNames = await this.productNames.allTextContents();

            hammerFound = hammerFound ||
                productNames.some(name => /hammer/i.test(name));

            wrenchFound = wrenchFound ||
                productNames.some(name => /wrench/i.test(name));

            drillFound = drillFound ||
                productNames.some(name => /drill/i.test(name));

            // Stop when all products are found
            if (hammerFound && wrenchFound && drillFound) {
                break;
            }

            // Check whether Next button is disabled
            const nextPageItem = this.nextPage.locator('..');

            const nextPageClass = await nextPageItem.getAttribute('class');

            if (nextPageClass?.includes('disabled')) {
                break;
            }

            // Capture current page products before navigation
            const previousProducts = productNames.join('|');

            await this.nextPage.click();

            // Wait for the product list to change
            await expect.poll(async () => {
                const currentProducts = await this.productNames.allTextContents();
                return currentProducts.join('|');
            }).not.toBe(previousProducts);
        }

        // Final verification
        expect(hammerFound, 'Hammer product should be displayed').toBe(true);
        expect(wrenchFound, 'Wrench product should be displayed').toBe(true);
        expect(drillFound, 'Drill product should be displayed').toBe(true);
    }

    // Verify Products After Unchecking a Category

    async verifyProductsAfterUncheckingCategory(expectedProducts) {

        await this.hammer.check();

        await this.wrench.check();

        await this.hammer.uncheck();

        await expect(this.hammer).not.toBeChecked();

        await expect(this.wrench).toBeChecked();

        await this.verifyProductResults(expectedProducts);

    }

    // Brand Section Heading

    async verifyBrandSectionHeading() {
        await expect(this.brandSectionHeading).toBeVisible();
        await expect(this.brandSectionHeading).toHaveText('By brand:');
    }

    // Brand Section Checkboxes Validation

    async verifyBrandCheckboxes() {
        await expect(this.brandCheckboxes).toHaveCount(2);

        await expect(this.forgeFlexTools).toBeVisible();
        await expect(this.forgeFlexTools).not.toBeChecked();

        await expect(this.mightyCraftHardware).toBeVisible();
        await expect(this.mightyCraftHardware).not.toBeChecked();

    }

    // Sustainability Section Heading

    async verifySustainabilitySectionHeading() {
        await expect(this.sustainabilitySectionHeading).toBeVisible();
        await expect(this.sustainabilitySectionHeading).toHaveText('Sustainability:');
    }

    // Sustainability Section Checkboxes Validation

    async verifySustainabilityCheckboxes() {
        await expect(this.sustainabilityCheckboxes).toHaveCount(1);
        await expect(this.ecoFriendlyProducts).toBeVisible();
        await expect(this.ecoFriendlyProducts).not.toBeChecked();

    }


    // Pagination Validation

    async verifyPagination() {

        // Pagination should be visible
        await expect(this.pagination).toBeVisible();

        // Verify number of page buttons
        await expect(this.paginationPages).toHaveCount(5);

        // Verify Previous button
        await expect(this.previousPage).toBeVisible();

        await expect(this.previousPage).toHaveAttribute(
            'aria-label',
            'Previous'
        );

        // Previous button should be disabled on first page
        const previousPageItems = this.previousPage.locator('..');

        await expect(previousPageItems).toHaveClass(/disabled/);

        // Verify page buttons
        for (let i = 1; i <= 5; i++) {

            const pageButton = this.paginationPages.nth(i - 1);

            await expect(pageButton).toBeVisible();

            await expect(pageButton).toHaveAttribute(
                'aria-label',
                `Page-${i}`
            );

            await expect(pageButton).toHaveText(`${i}`);
        }

        // Page 1 should initially be active
        await expect(this.paginationPageItems.nth(0))
            .toHaveClass(/active/);

        // Next button
        await expect(this.nextPage).toBeVisible();

        await expect(this.nextPage).toHaveAttribute(
            'aria-label',
            'Next'
        );

        // Next should be enabled on first page
        await expect(this.nextPage).toBeEnabled();
    }
    // Pagination Navigation Validation

    async verifyPaginationNavigation() {

        const totalPages = await this.paginationPages.count();

        for (let i = 1; i <= totalPages; i++) {

            const pageButton = this.paginationPages.nth(i - 1);
            const pageItem = this.paginationPageItems.nth(i - 1);

            // Click page
            await pageButton.click();

            // Verify selected page is active
            await expect(pageItem).toHaveClass(/active/);

            // Verify Previous button
            if (i === 1) {
                await expect(this.previousPage).toBeDisabled();
            } else {
                await expect(this.previousPage).toBeEnabled();
            }

            // Verify Next button
            if (i === totalPages) {
                await expect(this.nextPage).toBeDisabled();
            } else {
                await expect(this.nextPage).toBeEnabled();
            }

            // Products should be loaded
            await expect(this.productCards.first())
                .toBeVisible();

            // Verify products exist on current page
            const productCount = await this.productCards.count();

            expect(productCount).toBeGreaterThan(0);
        }
    }

    // Verify Next and Previous Navigation

    async verifyNextAndPreviousNavigation() {

        // Start from Page 1
        const pageOne = this.paginationPages.nth(0);

        await pageOne.click();

        // Page 1 should be active
        await expect(this.paginationPageItems.nth(0))
            .toHaveClass(/active/);

        // Previous disabled on Page 1

        const previousPageItems = this.previousPage.locator('..');

        await expect(previousPageItems).toHaveClass(/disabled/);

        // Go to Page 2
        await this.nextPage.click();

        // Page 2 should be active
        await expect(this.paginationPageItems.nth(1))
            .toHaveClass(/active/);

        await expect(this.previousPage).toBeEnabled();

        // Go back to Page 1
        await this.previousPage.click();

        // Page 1 should be active again
        await expect(this.paginationPageItems.nth(0))
            .toHaveClass(/active/);

        await expect(previousPageItems).toHaveClass(/disabled/);
    }

    // Verify All Product Cards

    async verifyAllProductCards() {
        await expect(this.productCards.first()).toBeVisible();
        const productCount = await this.productCards.count();

        expect(productCount).toBeGreaterThan(0);

        for (let i = 0; i < productCount; i++) {
            const productCard = this.productCards.nth(i);

            // Product card
            await expect(productCard).toBeVisible();

            // Product image
            const productImage = productCard.locator('img.card-img-top');

            await expect(productImage).toBeVisible();
            await expect(productImage).toHaveAttribute('alt', /.+/);
            await expect(productImage).toHaveAttribute('src', /.+/);

            // Product link
            await expect(productCard).toHaveAttribute(
                'href',
                /\/product\/.+/
            );

            // Product name
            const productName = productCard.getByTestId('product-name');

            await expect(productName).toBeVisible();
            await expect(productName).not.toHaveText('');

            // Product price
            const productPrice = productCard.getByTestId('product-price');

            await expect(productPrice).toBeVisible();
            await expect(productPrice).toHaveText(/\$\d+\.\d{2}/);

            // CO2 rating
            const co2Rating = productCard.getByTestId('co2-rating-badge');

            await expect(co2Rating).toBeVisible();

            // Compare button
            const compareButton = productCard.getByTestId('compare-btn');

            await expect(compareButton).toBeVisible();
            await expect(compareButton).toHaveAttribute(
                'aria-label',
                'Compare'
            );
            await expect(compareButton).toHaveAttribute(
                'aria-pressed',
                'false'
            );
        }
    }

    // Verify All Products Across Pages

    async verifyAllProductsAcrossPages() {

        const totalPages = await this.paginationPages.count();

        for (let pageNumber = 1; pageNumber <= totalPages; pageNumber++) {

            const pageButton = this.page.getByRole('button', {
                name: `Page - ${pageNumber} `
            });

            await pageButton.click();

            await expect(this.productCards.first()).toBeVisible();

            const productCount = await this.productCards.count();

            expect(productCount).toBeGreaterThan(0);

            for (let i = 0; i < productCount; i++) {

                const productCard = this.productCards.nth(i);

                await expect(productCard).toBeVisible();

                const productImage =
                    productCard.locator('img.card-img-top');

                await expect(productImage).toBeVisible();
                await expect(productImage)
                    .toHaveAttribute('alt', /.+/);
                await expect(productImage)
                    .toHaveAttribute('src', /.+/);

                await expect(productCard)
                    .toHaveAttribute('href', /\/product\/.+/);

                await expect(
                    productCard.getByTestId('product-name')
                ).toBeVisible();

                await expect(
                    productCard.getByTestId('product-price')
                ).toHaveText(/\$\d+\.\d{2}/);

                await expect(
                    productCard.getByTestId('co2-rating-badge')
                ).toBeVisible();

                const compareButton =
                    productCard.getByTestId('compare-btn');

                await expect(compareButton).toBeVisible();
                await expect(compareButton)
                    .toHaveAttribute('aria-label', 'Compare');
                await expect(compareButton)
                    .toHaveAttribute('aria-pressed', 'false');
            }
        }
    }






}

















module.exports = { HomePage };