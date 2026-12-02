const { test, expect } = require('../fixtures/test-fixtures');

test.describe('Home Page Tests', () => {

    // Open Home page before every test
    test.beforeEach(async ({ homePage }) => {

        await homePage.goto();

    });

    // -----------------------
    //     HomePage 
    // .....................

    // --HomePageLogo Validation--

    test('verify Home Page Logo', async ({ homePage }) => {

        await homePage.verifyHomePageLogo();

    });

    // --Banner Image Validation--

    test('verify Banner Image', async ({ homePage }) => {

        await homePage.verifyBannerImage();

    });

    // --Home Link Validation--

    test('verify Home Link', async ({ homePage }) => {

        await homePage.verifyHomeLink();

        await homePage.verifyHomeLinkNavigation();

    });

    //--- Categories Dropdown Validation--

    test('verify Categories Dropdown', async ({ homePage }) => {

        await homePage.verifyCategoriesDropdown();

        await homePage.verifyCategoriesDropdownExpanded();

    });

    // --Categories Dropdown Options Visibility And Attributes--

    test('verify Categories OptionsVisibiity And Attributes', async ({ homePage }) => {

        await homePage.verifyCategoriesDropdownExpanded();

        await homePage.verifyCategoriesOptionsVisibilityAndAttributes();

    });

    // --Categories Options Count--

    test('verify Categories Options Count ', async ({ homePage }) => {

        await homePage.verifyCategoryOptionsCount();


    });

    // --Categories Options Text--

    test('verify Categories Options Text', async ({ homePage }) => {

        await homePage.verifyCategoryOptionsText();

    });

    // --Categories Options Navigation--

    // 1.HandTools Link Navigation

    test('verify Hand Tools Link Navigation', async ({ homePage }) => {

        await homePage.verifyHandToolsLinkNavigation();

    });

    // --Hammer Category Filter--

    test('verify Hammer Category Filter', async ({ homePage }) => {

        await homePage.verifyHammerCategoryFilter();

    });

    // 2.PowerTools Link Navigation
    test('verify Power Tools Link Navigation', async ({ homePage }) => {

        await homePage.verifyPowerToolsLinkNavigation();

    });

    // 3.Other Link Navigation

    test('verify Other Link Navigation', async ({ homePage }) => {

        await homePage.verifyOtherLinkNavigation();

    });

    // 4.SpecialTools Link Navigation

    test('verify Special Tools Link Navigation', async ({ homePage }) => {

        await homePage.verifySpecialToolsLinkNavigation();

    });

    // 5.Rentals Link Navigation    

    test('verify Rentals Link Navigation', async ({ homePage }) => {

        await homePage.verifyRentalsLinkNavigation();

    });

    // --Contact Link Validation--

    test('verify Contact Link', async ({ homePage }) => {

        await homePage.verifyContactLink();

    });

    // --Contact Link Navigation--

    test('verify Contact Link Navigation', async ({ homePage }) => {

        await homePage.verifyContactLinkNavigation();

    });

    // --SignIn Link Validation--     

    test('verify SignIn Link', async ({ homePage }) => {

        await homePage.verifySignInLink();

    });

    // --SignIn Link Navigation--

    test('verify SignIn Link Navigation', async ({ homePage }) => {

        await homePage.verifySignInLinkNavigation();

    });

    // --Globe Icon Validation--

    test('verify Globe Icon', async ({ homePage }) => {

        await homePage.verifyGlobeIcon();

    });

    // --Language Dropdown Validation--

    test('verify Language Dropdown', async ({ homePage }) => {

        await homePage.verifyLanguageDropdown();

    });

    // ---Language Dropdown Options Validation--

    test('verify Language Dropdown Options Validation', async ({ homePage }) => {

        await homePage.verifyLanguageDropdownOptions();

    });

    //---Language Options Count And Text--

    test('verify Language Options Count and Text', async ({ homePage }) => {

        await homePage.verifyLanguageOptionsCountAndText();

    });

    // --select French Language Option--

    test('verify Select French Language Option', async ({ homePage }) => {

        await homePage.selectFrenchLanguage();

    });

    // --Verify French content across all pages--

   test('Verify French content across all pages', async ({ page, homePage }) => {

    await page.goto('/');

    await homePage.selectFrenchLanguage();

    const pages = [
        '/',
        '/contact',
        '/auth/login',
        '/auth/register'
    ];

    for (const route of pages) {

        await page.goto(route);

        await homePage.verifyFrenchLanguageSelected();

        await homePage.verifyFrenchNavigation();
    }
});
    // --Sort Dropdown Options Count And Text Validation--

    test('verify Sort Dropdown Options Count And Text Validation', async ({ homePage }) => {

        await homePage.verifySortDropdownOptionsCountAndText();

    });

    // --Product Sorting with Pagination Validation--

    test('Verify product sorting with pagination', async ({ homePage }) => {

        await homePage.verifyNameAscending();

        // await homePage.verifyNameDescending();

        await homePage.verifyPriceAscending();

        await homePage.verifyPriceDescending();

        await homePage.verifyCO2Ascending();

        await homePage.verifyCO2Descending();
    });

    // Product Sorting in NameDescending Order Validation

    test('Verify product sorting in NameDescending Order', async ({ homePage }) => {

        await homePage.verifyNameDescending();

    });


    // --Price Range Heading and Price Range Icon--

    test('verify Price Range Heading and Price Range Icon', async ({ homePage }) => {

        await homePage.verifyPriceRangeHeadingAndIcon();

    });

    // --Price Range Slider Validation--

    test('verify Price Range Slider Validation', async ({ homePage }) => {

        await homePage.verifyPriceRangeSlider();

    });

    /* --Verify Products Match Price Range--

    test.only('Verify products match selected price range', async ({ homePage }) => {

        await homePage.minPriceSlider.focus();

        for (let i = 0; i < 49; i++) {
            await homePage.minPriceSlider.press('ArrowRight');
        }

        await homePage.maxPriceSlider.focus();

        for (let i = 0; i < 20; i++) {
            await homePage.maxPriceSlider.press('ArrowLeft');
        }

        await expect(homePage.minPriceSlider)
            .toHaveAttribute('aria-valuenow', '50');

        await expect(homePage.maxPriceSlider)
            .toHaveAttribute('aria-valuenow', '80');

        await homePage.verifyProductsMatchPriceRange(50, 80);
    });*/

    // --Search Section Heading and Search Icon Validation--

    test('verify Search Section Heading and Search Icon Validation', async ({ homePage }) => {

        await homePage.verifySearchHeadingAndIcon();

    });

    //-- Search Section Validation---

    test('verify Search Section Validation', async ({ homePage }) => {

        await homePage.verifySearchSection();

    });

    //--Search with valid product name--

    test('Verify search with valid product name', async ({ homePage }) => {

        await homePage.searchProduct('Hammer');

        await expect(homePage.productNames.first())
            .toContainText(/hammer/i);
    });

    // -- Search with partial product name--

    test('Verify search with partial product name', async ({ homePage }) => {

        await homePage.searchProduct('Ham');

        await expect(homePage.productNames.first())
            .toContainText(/ham/i);
    });

    // --Search with invalid product name--

    test('Verify search with invalid product name', async ({ homePage }) => {

        await homePage.searchProduct('XYZ12345');

        await expect(homePage.productCards).toHaveCount(0);
    });

    // --Search with empty input--

    test('Verify search with empty input', async ({ homePage }) => {

        await homePage.searchProduct('');

        // Verify all available products are displayed
        await expect(homePage.productCards.first()).toBeVisible();

    });

    // --Verify search with spaces--

    test('Verify search with spaces', async ({ homePage }) => {

        await homePage.searchProduct('   ');

        await expect(homePage.productCards.first()).toBeVisible();

    });

    // --Verify search is case insensitive--

    test('Verify search is case insensitive', async ({ homePage }) => {

        await homePage.searchProduct('HAMMER');

        await expect(homePage.productNames.first())
            .toContainText(/hammer/i);

    });

    // --Verify reset button clears search input--

    test('Verify reset button clears search input', async ({ homePage }) => {

        await homePage.enterSearchText('Hammer');

        await homePage.resetSearch();

        await expect(homePage.searchInput).toHaveValue('');
    });

    // --Verify search button works after reset--

    test('Verify search button works after reset', async ({ homePage }) => {

        await homePage.searchProduct('Hammer');

        await homePage.resetSearch();

        await homePage.searchProduct('Saw');

        await expect(homePage.productNames.first())
            .toContainText(/saw/i);
    });

    // --Verify search with special characters--

    test('Verify search with special characters', async ({ homePage }) => {

        await homePage.searchProduct('@#$%');

        await expect(homePage.productCards).toHaveCount(0);
    });


    // Filters Section Heading and Icon Validation

    test('verify Filters Section Heading and Icon Validation', async ({ homePage }) => {

        await homePage.verifyFiltersHeadingAndIcon();

    });

    // Categories Section Heading Validation

    test('verify Categories Section Heading Validation', async ({ homePage }) => {

        await homePage.verifyCategoriesSectionHeading();

    });

    // Categories Section Checkboxes Visibility Validation

    test('verify Categories Section Checkboxes visibility Validation', async ({ homePage }) => {

        await homePage.verifyCategoryCheckboxesVisibility();

    });

    // --Verify all category checkbox texts and initial unchecked state Validation--

    test('Verify all category checkbox texts and initial unchecked state', async ({ homePage }) => {
        await homePage.verifyCategoryCheckboxes();
    });

    // Hammer filter

    test('Verify Hammer category products', async ({ homePage }) => {

        await homePage.verifyHammerCategoryFilter();

    });


    // Wrench filter

    test('Verify Wrench category products', async ({ homePage }) => {

        await homePage.verifyWrenchCategoryFilter();

    });


    // Multiple category filter

    test('Verify Hammer and Wrench products', async ({ homePage }) => {

        await homePage.verifyMultipleCategoryFilters();

    });


    // Three category filter

    test('Verify Hammer, Wrench and Drill products', async ({ homePage }) => {

        await homePage.verifyThreeCategoryFilters();

    });


    // Uncheck category

    test('Verify products after unchecking Hammer', async ({ homePage }) => {

        await homePage.verifyProductsAfterUncheckingCategory(
            categoryData.wrench
        );

    });

    // Brand Section Heading Validation

    test('verify Brand Section Heading Validation', async ({ homePage }) => {

        await homePage.verifyBrandSectionHeading();

    });

    // Brand Section Checkboxes Validation

    test('verify Brand Section Checkboxes Validation', async ({ homePage }) => {

        await homePage.verifyBrandCheckboxes();

    });

    // Sustainability Section Heading Validation

    test('verify Sustainability Section Heading Validation', async ({ homePage }) => {

        await homePage.verifySustainabilitySectionHeading();
    });

    // Sustainability Section Checkboxes Validation

    test('verify Sustainability Section Checkboxes Validation', async ({ homePage }) => {

        await homePage.verifySustainabilityCheckboxes();

    });

    // Pagination Section Validation

    test('Verify Pagination', async ({ homePage }) => {

        await homePage.verifyPagination();

    });

    // Pagination Navigation Validation

    test('Verify Pagination Navigation', async ({ homePage }) => {

        await homePage.verifyPaginationNavigation();

    });

    // Verify Next and Previous Navigation

    test('Verify Next and Previous Navigation', async ({ homePage }) => {

        await homePage.verifyNextAndPreviousNavigation();

    });

    //Verify All Product Cards

    test('verify All Product Cards', async ({ homePage }) => {

        await homePage.verifyAllProductCards();

    });

    // Verify All Products Across Pages

    test('verify All Products Across Pages', async ({ homePage }) => {

        await homePage.verifyAllProductsAcrossPages();

    });






});
