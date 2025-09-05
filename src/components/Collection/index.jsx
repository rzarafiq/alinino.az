import { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  FaRegStar,
  FaRegCommentDots,
  FaMinus,
  FaPlus,
  FaHeart,
  FaRegHeart,
  FaChevronLeft,
  FaChevronRight,
  FaChevronDown,
  FaWhatsapp,
  FaChevronUp,
  FaTimes,
} from 'react-icons/fa';
import { FiFilter } from 'react-icons/fi';
import { BsCart3 } from 'react-icons/bs';
import { RiCloseFill } from 'react-icons/ri';
import { GoArrowLeft, GoArrowRight } from 'react-icons/go';
import { Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Slider } from 'antd';
import 'antd/dist/reset.css';
import {
  getAllProducts,
  getAllCategories,
  fetchProductsByCategory,
} from '../../services/index';
import ReCAPTCHA from 'react-google-recaptcha';
import { scrollTop } from '../../utility/scrollTop';
import alinino_logo from '../../assets/img/alinino_logo.png';
import aze from '../../assets/img/aze.png';
import tr from '../../assets/img/tr.png';
import eng from '../../assets/img/eng.png';
import rus from '../../assets/img/rus.png';
import fr_de from '../../assets/img/fr_de.png';
import { Paginator } from 'primereact/paginator';

function Collection() {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [navigationStack, setNavigationStack] = useState([
    { type: 'root', label: 'Kataloq' },
  ]);
  const [showOnlyAvailable, setShowOnlyAvailable] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [sliderValues, setSliderValues] = useState([0, 100]);
  const [isThemeOpen, setIsThemeOpen] = useState(true);
  const [selectedThemes, setSelectedThemes] = useState(new Set());
  const [isGenreOpen, setIsGenreOpen] = useState(true);
  const [selectedGenres, setSelectedGenres] = useState(new Set());
  const [isAuthorOpen, setIsAuthorOpen] = useState(true);
  const [selectedAuthors, setSelectedAuthors] = useState(new Set());
  const [isLanguageOpen, setIsLanguageOpen] = useState(true);
  const [selectedLanguages, setSelectedLanguages] = useState(new Set());
  const [isSeriesOpen, setIsSeriesOpen] = useState(true);
  const [selectedSeries, setSelectedSeries] = useState(new Set());
  const [isBrandOpen, setIsBrandOpen] = useState(true);
  const [selectedBrands, setSelectedBrands] = useState(new Set());
  const [isPageCountOpen, setIsPageCountOpen] = useState(true);
  const [selectedPageCounts, setSelectedPageCounts] = useState(new Set());
  const [cartProducts, setCartProducts] = useState([]);
  const [cartQuantities, setCartQuantities] = useState({});
  const [likedProductIds, setLikedProductIds] = useState({});
  const [hoveredProductId, setHoveredProductId] = useState(null);
  const [isViewedBeginning, setIsViewedBeginning] = useState(true);
  const [isViewedEnd, setIsViewedEnd] = useState(false);
  const viewedSwiperRef = useRef(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFirstSlide, setIsFirstSlide] = useState(true);
  const [isLastSlide, setIsLastSlide] = useState(false);
  const swiperRef = useRef(null);
  const modalRef = useRef(null);
  const [isFavoritesLimitOpen, setIsFavoritesLimitOpen] = useState(false);
  const limitModalRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);
  const [isPreorderOpen, setIsPreorderOpen] = useState(false);
  const [preorderProduct, setPreorderProduct] = useState(null);
  const preorderModalRef = useRef(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [viewedProducts, setViewedProducts] = useState([]);
  const [sortOption, setSortOption] = useState('');
  const filteredViewedProducts = viewedProducts.filter((p) => p !== null);
  const [isMobModalOpen, setIsMobModalOpen] = useState(false);
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const image = [
    { img: aze, label: 'Azərbaycan Dilində Kitablar' },
    { img: tr, label: 'Türk Dilində Kitablar' },
    { img: eng, label: 'İngilis Dilində Kitablar' },
    { img: rus, label: 'Rus Dilində Kitablar' },
    { img: fr_de, label: 'Fransız və Alman dilində kitablar' },
  ];

  // --- State for Main Categories ---
  const [openAzDil, setOpenAzDil] = useState(false);
  const [openTrDil, setOpenTrDil] = useState(false);
  const [openEnDil, setOpenEnDil] = useState(false);
  const [openRusDil, setOpenRuDil] = useState(false);
  const [openFrDeDil, setOpenFrDeDil] = useState(false);

  // --- State for Subcategories of "Azərbaycan Dilində Kitablar" ---
  const [openAzBedii, setOpenAzBedii] = useState(false);
  const [openAzUsaq, setOpenAzUsaq] = useState(false);
  const [openAzQeyriBedii, setOpenAzQeyriBedii] = useState(false);

  // --- State for Subcategories of "Türk Dilində Kitablar" ---
  const [openTrBedii, setOpenTrBedii] = useState(false);
  const [openTrUsaq, setOpenTrUsaq] = useState(false);

  // --- State for Subcategories of "Enilis Dilində Kitablar" ---
  const [openEnQeyriBedii, setOpenEnQeyriBedii] = useState(false);
  const [openEnBedii, setOpenEnBedii] = useState(false);

  // --- State for Subcategories of "Rus Dilində Kitablar" ---
  const [openRuBedii, setOpenRuBedii] = useState(false);
  const [openRuUsaq, setOpenRuUsaq] = useState(false);

  // --- State for Subcategories of "Fransız və Alman Dilində Kitablar" ---
  const [openFrDeBedii, setOpenFrDeBedii] = useState(false);
  const [openFrDeUsaq, setOpenFrDeUsaq] = useState(false);
  const [openFrDeQeyriBedii, setOpenFrDeQeyriBedii] = useState(false);

  // --- State for Sub-Subcategories of "Azərbaycan Dilində Kitablar" -> "Bədii Ədəbiyyat" ---
  const [openAzBediiKlassika, setOpenAzBediiKlassika] = useState(false);
  const [openAzBediiMuasirAz, setOpenAzBediiMuasirAz] = useState(false);
  const [openAzBediiMuasirXarici, setOpenAzBediiMuasirXarici] = useState(false);
  const [openAzBediiPoeziya, setOpenAzBediiPoeziya] = useState(false);
  const [openAzBediiDetektiv, setOpenAzBediiDetektiv] = useState(false);

  // --- State for Sub-Subcategories of "Azərbaycan Dilində Kitablar" -> "Uşaq Ədəbiyyatı" ---
  const [openAzUsaqBedii, setOpenAzUsaqBedii] = useState(false);
  const [openAzUsaqBoyamalar, setOpenAzUsaqBoyamalar] = useState(false);

  // --- State for Sub-Subcategories of "Azərbaycan Dilində Kitablar" -> "Qeyri-Bədii Ədəbiyyat" ---
  const [openAzQeyriBediiTarix, setOpenAzQeyriBediiTarix] = useState(false);

  // --- State for Sub-Subcategories of "Türk Dilində Kitablar" -> "Bədii Ədəbiyyat" ---
  const [openTrBediiKlassika, setOpenTrBediiKlassika] = useState(false);
  const [openTrBediiYeni, setOpenTrBediiYeni] = useState(false);

  // --- State for Sub-Subcategories of "Türk Dilində Kitablar" -> "Türk Dilində Uşaq Ədəbiyyatı" ---
  const [openTrUsaqEnsiklopediya, setOpenTrUsaqEnsiklopediya] = useState(false);

  // --- State for Sub-Subcategories of "Enilis Dilində Kitablar" -> "Qeyri-Bədii Ədəbiyyat" ---
  const [openEnQeyriBediiXariciDil, setOpenEnQeyriBediiXariciDil] =
    useState(false);

  // --- State for Sub-Subcategories of "Enilis Dilində Kitablar" -> "Enilis Dilində Bədii Ədəbiyyat" ---
  const [openEnBediiDetektiv, setOpenEnBediiDetektiv] = useState(false);

  // --- State for Sub-Subcategories of "Rus Dilində Kitablar" -> "Bədii Ədəbiyyat" ---
  const [openRuBediiMuasirXarici, setOpenRuBediiMuasirXarici] = useState(false);
  const [openRuBediiAzRus, setOpenRuBediiAzRus] = useState(false);
  const [openRuBediiFantastika, setOpenRuBediiFantastika] = useState(false);

  // --- State for Sub-Subcategories of "Rus Dilində Kitablar" -> "Uşaq Ədəbiyyatı" ---
  const [openRuUsaqEnsiklopediya, setOpenRuUsaqEnsiklopediya] = useState(false);
  const [openRuUsaqBedii, setOpenRuUsaqBedii] = useState(false);
  const [openRuUsaqOyrədici, setOpenRuUsaqOyrədici] = useState(false);

  // --- State for Sub-Subcategories of "Fransız və Alman Dilində Kitablar" -> "Bədii Ədəbiyyat" ---
  const [openFrDeBediiMuasirXarici, setOpenFrDeBediiMuasirXarici] =
    useState(false);
  const [openFrDeBediiKinoroman, setOpenFrDeBediiKinoroman] = useState(false);
  const [openFrDeBediiSevgi, setOpenFrDeBediiSevgi] = useState(false);
  const [openFrDeBediiDetektiv, setOpenFrDeBediiDetektiv] = useState(false);
  const [openFrDeBediiMüasirXaricilər, setOpenFrDeBediiMüasirXaricilər] =
    useState(false); // Note: Typo in original
  const [openFrDeBediiTarixi, setOpenFrDeBediiTarixi] = useState(false);

  // --- State for Sub-Subcategories of "Fransız və Alman Dilində Kitablar" -> "Uşaq Ədəbiyyatı" ---
  const [openFrDeUsaqNagilar, setOpenFrDeUsaqNagilar] = useState(false);
  const [openFrDeUsaqBedii, setOpenFrDeUsaqBedii] = useState(false);

  // --- State for Sub-Subcategories of "Fransız və Alman Dilində Kitablar" -> "Qeyri-Bədii Ədəbiyyat" ---
  const [openFrDeQeyriBediiPsixologiya, setOpenFrDeQeyriBediiPsixologiya] =
    useState(false);
  const [openFrDeQeyriBediiFəlsəfə, setOpenFrDeQeyriBediiFəlsəfə] =
    useState(false);
  const [openFrDeQeyriBediiTibb, setOpenFrDeQeyriBediiTibb] = useState(false);
  const [openFrDeQeyriBediiXariciDil, setOpenFrDeQeyriBediiXariciDil] =
    useState(false);
  const [openFrDeQeyriBediiMemuar, setOpenFrDeQeyriBediiMemuar] =
    useState(false);
  const [openFrDeQeyriBediiHazırlıq, setOpenFrDeQeyriBediiHazırlıq] =
    useState(false);

  // Effect to handle URL parameters on component mount or URL change
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const tab = searchParams.get('tab'); // Main category
    const subcategory = searchParams.get('subcategory'); // Subcategory
    const subsubcategory = searchParams.get('subsubcategory'); // Sub-subcategory

    // --- Reset ALL states first ---
    // Main Categories
    setOpenAzDil(false);
    setOpenTrDil(false);
    setOpenEnDil(false);
    setOpenRuDil(false);
    setOpenFrDeDil(false);

    // Azərbaycan Subcategories
    setOpenAzBedii(false);
    setOpenAzUsaq(false);
    setOpenAzQeyriBedii(false);
    // Azərbaycan Sub-Subcategories
    setOpenAzBediiKlassika(false);
    setOpenAzBediiMuasirAz(false);
    setOpenAzBediiMuasirXarici(false);
    setOpenAzBediiPoeziya(false);
    setOpenAzBediiDetektiv(false);
    setOpenAzUsaqBedii(false);
    setOpenAzUsaqBoyamalar(false);
    setOpenAzQeyriBediiTarix(false);

    // Türk Subcategories
    setOpenTrBedii(false);
    setOpenTrUsaq(false);
    // Türk Sub-Subcategories
    setOpenTrBediiKlassika(false);
    setOpenTrBediiYeni(false);
    setOpenTrUsaqEnsiklopediya(false);

    // Enilis Subcategories
    setOpenEnQeyriBedii(false);
    setOpenEnBedii(false);
    // Enilis Sub-Subcategories
    setOpenEnQeyriBediiXariciDil(false);
    setOpenEnBediiDetektiv(false);

    // Rus Subcategories
    setOpenRuBedii(false);
    setOpenRuUsaq(false);
    // Rus Sub-Subcategories
    setOpenRuBediiMuasirXarici(false);
    setOpenRuBediiAzRus(false);
    setOpenRuBediiFantastika(false);
    setOpenRuUsaqEnsiklopediya(false);
    setOpenRuUsaqBedii(false);
    setOpenRuUsaqOyrədici(false);

    // Fransız/Alman Subcategories
    setOpenFrDeBedii(false);
    setOpenFrDeUsaq(false);
    setOpenFrDeQeyriBedii(false);
    // Fransız/Alman Sub-Subcategories
    setOpenFrDeBediiMuasirXarici(false);
    setOpenFrDeBediiKinoroman(false);
    setOpenFrDeBediiSevgi(false);
    setOpenFrDeBediiDetektiv(false);
    setOpenFrDeBediiMüasirXaricilər(false);
    setOpenFrDeBediiTarixi(false);
    setOpenFrDeUsaqNagilar(false);
    setOpenFrDeUsaqBedii(false);
    setOpenFrDeQeyriBediiPsixologiya(false);
    setOpenFrDeQeyriBediiFəlsəfə(false);
    setOpenFrDeQeyriBediiTibb(false);
    setOpenFrDeQeyriBediiXariciDil(false);
    setOpenFrDeQeyriBediiMemuar(false);
    setOpenFrDeQeyriBediiHazırlıq(false);

    // --- Check the 'tab' parameter and set the corresponding main category state ---
    if (tab === 'Azərbaycan Dilində Kitablar') {
      setOpenAzDil(true);
      if (subcategory === 'Bədii Ədəbiyyat') {
        setOpenAzBedii(true);
        if (subsubcategory === 'Azərbaycan Və Dünya Klassikası')
          setOpenAzBediiKlassika(true);
        else if (subsubcategory === 'Müasir Azərbaycan Ədəbiyyatı')
          setOpenAzBediiMuasirAz(true);
        else if (subsubcategory === 'Müasir Xarici Nəşrlər')
          setOpenAzBediiMuasirXarici(true);
        else if (subsubcategory === 'Poeziya') setOpenAzBediiPoeziya(true);
        else if (subsubcategory === 'Detektivlər. Trillerlər')
          setOpenAzBediiDetektiv(true);
      } else if (subcategory === 'Uşaq Ədəbiyyatı') {
        setOpenAzUsaq(true);
        if (subsubcategory === 'Uşaqlar Üçün Bədii Ədəbiyyat')
          setOpenAzUsaqBedii(true);
        else if (subsubcategory === 'Boyamalar') setOpenAzUsaqBoyamalar(true);
      } else if (subcategory === 'Qeyri-Bədii Ədəbiyyat') {
        setOpenAzQeyriBedii(true);
        if (subsubcategory === 'Tarix. Hüquq') setOpenAzQeyriBediiTarix(true);
      }
    } else if (tab === 'Türk Dilində Kitablar') {
      setOpenTrDil(true);
      if (subcategory === 'Bədii Ədəbiyyat') {
        setOpenTrBedii(true);
        if (subsubcategory === 'Dünya Və Türk Klassikası')
          setOpenTrBediiKlassika(true);
        else if (subsubcategory === 'Yeni Türk nəşrləri')
          setOpenTrBediiYeni(true);
      } else if (subcategory === 'Türk Dilində Uşaq Ədəbiyyatı') {
        setOpenTrUsaq(true);
        if (subsubcategory === 'Ensiklopediyalar. Təlim')
          setOpenTrUsaqEnsiklopediya(true);
      }
    } else if (tab === 'İngilis Dilində Kitablar') {
      setOpenEnDil(true);
      if (subcategory === 'Qeyri-Bədii Ədəbiyyat') {
        setOpenEnQeyriBedii(true);
        if (subsubcategory === 'Xarici dillər və hazırlıq')
          setOpenEnQeyriBediiXariciDil(true);
      } else if (subcategory === 'İngilis Dilində Bədii Ədəbiyyat') {
        setOpenEnBedii(true);
        if (subsubcategory === 'Detektiv və trillerlər')
          setOpenEnBediiDetektiv(true);
      }
    } else if (tab === 'Rus Dilində Kitablar') {
      setOpenRuDil(true);
      if (subcategory === 'Bədii Ədəbiyyat') {
        setOpenRuBedii(true);
        if (subsubcategory === 'Müasir Xarici Nəşr')
          setOpenRuBediiMuasirXarici(true);
        else if (subsubcategory === 'Azərbaycan Ədəbiyyatı Rus Dilində')
          setOpenRuBediiAzRus(true);
        else if (subsubcategory === 'Fantastika')
          setOpenRuBediiFantastika(true);
      } else if (subcategory === 'Uşaq Ədəbiyyatı') {
        setOpenRuUsaq(true);
        if (subsubcategory === 'Ensiklopediyalar')
          setOpenRuUsaqEnsiklopediya(true);
        else if (subsubcategory === 'Uşaqlar Üçün Bədii Ədəbiyyat')
          setOpenRuUsaqBedii(true);
        else if (subsubcategory === 'Öyrədici vəsaitlər')
          setOpenRuUsaqOyrədici(true);
      }
    } else if (tab === 'Fransız və Alman Dilində Kitablar') {
      setOpenFrDeDil(true);
      if (subcategory === 'Bədii Ədəbiyyat') {
        setOpenFrDeBedii(true);
        if (subsubcategory === 'Müasir Xarici Nəşr')
          setOpenFrDeBediiMuasirXarici(true);
        else if (subsubcategory === 'Kinoromanlar')
          setOpenFrDeBediiKinoroman(true);
        else if (subsubcategory === 'Sevgi Romanları')
          setOpenFrDeBediiSevgi(true);
        else if (subsubcategory === 'Detektivlər. Trillerlər')
          setOpenFrDeBediiDetektiv(true);
        else if (subsubcategory === 'Müasir Xarici Nəşrlər')
          setOpenFrDeBediiMüasirXaricilər(true);
        else if (subsubcategory === 'Tarixi Romanlar')
          setOpenFrDeBediiTarixi(true);
      } else if (subcategory === 'Uşaq Ədəbiyyatı') {
        setOpenFrDeUsaq(true);
        if (subsubcategory === 'Nağıllar') setOpenFrDeUsaqNagilar(true);
        else if (subsubcategory === 'Uşaqlar Üçün Bədii Ədəbiyyat')
          setOpenFrDeUsaqBedii(true);
      } else if (subcategory === 'Qeyri-Bədii Ədəbiyyat') {
        setOpenFrDeQeyriBedii(true);
        if (subsubcategory === 'Psixologiya. Ezoterika')
          setOpenFrDeQeyriBediiPsixologiya(true);
        else if (subsubcategory === 'Fəlsəfə və Elm')
          setOpenFrDeQeyriBediiFəlsəfə(true);
        else if (subsubcategory === 'Tibb, sağlamlıq')
          setOpenFrDeQeyriBediiTibb(true);
        else if (subsubcategory === 'Xarici dillər və hazırlıq')
          setOpenFrDeQeyriBediiXariciDil(true);
        else if (subsubcategory === 'Memuarlar. Bioqrafiyalar. Aforizmlər')
          setOpenFrDeQeyriBediiMemuar(true);
        else if (subsubcategory === 'Hazırlıq. Xarici dil. Lüğətlər')
          setOpenFrDeQeyriBediiHazırlıq(true);
      }
    }
  }, [location.search]);

  // --- Helper function to find category by name ---
  const findCategoryByName = (categoriesArray, categoryName) => {
    if (!Array.isArray(categoriesArray) || !categoryName) return null;
    return (
      categoriesArray.find(
        (cat) => cat.category && cat.category.trim() === categoryName.trim()
      ) || null
    );
  };

  // --- Modify the initial data loading useEffect ---
  useEffect(() => {
    const loadProductsAndCategories = async () => {
      setLoading(true);
      try {
        const [productsData, categoriesData] = await Promise.all([
          getAllProducts(),
          getAllCategories(),
        ]);
        let productsArray = [];
        if (Array.isArray(productsData)) {
          productsArray = productsData;
        } else if (
          productsData &&
          typeof productsData === 'object' &&
          !Array.isArray(productsData)
        ) {
          console.warn(
            'getAllProducts returned an object, expected array. Check API structure.',
            productsData
          );
          productsArray = Object.values(productsData).flat();
        } else {
          console.error('Unexpected products data format:', productsData);
          productsArray = [];
        }

        const categoriesArray = Array.isArray(categoriesData)
          ? categoriesData
          : [];
        console.log('Processed products array:', productsArray.length);
        console.log('Processed categories array:', categoriesArray.length);

        setAllProducts(productsArray);
        setCategories(categoriesArray);
        setProducts(productsArray);

        // Set price range based on fetched products
        const prices = productsArray
          .map((p) => parseFloat(p.variants?.[0]?.price || 0))
          .filter((p) => !isNaN(p));
        const maxPrice = prices.length > 0 ? Math.max(...prices) : 100;
        setPriceRange([0, maxPrice]);
        setSliderValues([0, maxPrice]);

        console.log('Initial data load complete.');
      } catch (err) {
        console.error('Error during initial data load:', err);
        setProducts([]);
        setCategories([]);
        setAllProducts([]);
      } finally {
        setLoading(false);
      }
    };

    loadProductsAndCategories();
  }, []);

  // --- Modify the URL parameter handling useEffect ---
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const tab = searchParams.get('tab');
    const subcategory = searchParams.get('subcategory');
    const subsubcategory = searchParams.get('subsubcategory');

    console.log('URL params changed:', { tab, subcategory, subsubcategory });

    // Reset ALL category states first
    resetAllStates();

    const loadProductsForUrl = async () => {
      if (!tab) {
        console.log("No 'tab' parameter, showing all products.");
        setProducts(allProducts);
        setNavigationStack([{ type: 'root', label: 'Kataloq' }]);
        return;
      }

      setLoading(true);
      try {
        const mainCategory = findCategoryByName(categories, tab);
        if (!mainCategory) {
          console.warn(`Main category '${tab}' not found in categories list.`);
          setProducts([]);
          setNavigationStack([
            { type: 'root', label: 'Kataloq' },
            { type: 'main', label: tab, id: null, notFound: true },
          ]);
          return;
        }

        console.log('Found main category:', mainCategory);
        if (tab === 'Azərbaycan Dilində Kitablar') setOpenAzDil(true);
        else if (tab === 'Türk Dilində Kitablar') setOpenTrDil(true);
        else if (tab === 'İngilis Dilində Kitablar') setOpenEnDil(true);
        else if (tab === 'Rus Dilində Kitablar') setOpenRuDil(true);
        else if (tab === 'Fransız və Alman Dilində Kitablar')
          setOpenFrDeDil(true);

        // 3. Build initial navigation stack
        let newNavigationStack = [
          { type: 'root', label: 'Kataloq' },
          { type: 'main', label: mainCategory.category, id: mainCategory.id },
        ];
        setNavigationStack(newNavigationStack);

        // 4. Fetch or filter products for the main category
        let productsForCurrentLevel = [];
        if (mainCategory.id) {
          // --- Use the service function to fetch products by category ID ---
          productsForCurrentLevel = await fetchProductsByCategory(
            mainCategory.id
          );
          console.log(
            `Fetched ${productsForCurrentLevel.length} products for main category ID ${mainCategory.id} (${mainCategory.category})`
          );
        } else {
          // Fallback if ID is missing, filter from allProducts
          productsForCurrentLevel = allProducts.filter(
            (p) =>
              p.category_id === mainCategory.id ||
              p.category_hierarchy?.[0] === mainCategory.category ||
              p.properties?.some((prop) => prop.title === mainCategory.category)
          );
          console.log(
            `Filtered ${productsForCurrentLevel.length} products for main category '${mainCategory.category}' (ID missing)`
          );
        }
        setProducts(productsForCurrentLevel);

        // 5. Handle Subcategory (if present)
        if (subcategory) {
          console.log('Handling subcategory:', subcategory);
          if (tab === 'Azərbaycan Dilində Kitablar') {
            if (subcategory === 'Bədii Ədəbiyyat') setOpenAzBedii(true);
            else if (subcategory === 'Uşaq Ədəbiyyatı') setOpenAzUsaq(true);
            else if (subcategory === 'Qeyri-Bədii Ədəbiyyat')
              setOpenAzQeyriBedii(true);
          } else if (tab === 'Türk Dilində Kitablar') {
            if (subcategory === 'Bədii Ədəbiyyat') setOpenTrBedii(true);
            else if (subcategory === 'Türk Dilində Uşaq Ədəbiyyatı')
              setOpenTrUsaq(true);
          } else if (tab === 'İngilis Dilində Kitablar') {
            if (subcategory === 'Qeyri-Bədii Ədəbiyyat')
              setOpenEnQeyriBedii(true);
            else if (subcategory === 'Enilis Dilində Bədii Ədəbiyyat')
              setOpenEnBedii(true);
          } else if (tab === 'Rus Dilində Kitablar') {
            if (subcategory === 'Bədii Ədəbiyyat') setOpenRuBedii(true);
            else if (subcategory === 'Uşaq Ədəbiyyatı') setOpenRuUsaq(true);
          } else if (tab === 'Fransız və Alman dilində kitablar') {
            if (subcategory === 'Bədii Ədəbiyyat') setOpenFrDeBedii(true);
            else if (subcategory === 'Uşaq Ədəbiyyatı') setOpenFrDeUsaq(true);
            else if (subcategory === 'Qeyri-Bədii Ədəbiyyat')
              setOpenFrDeQeyriBedii(true);
          }

          // Update navigation stack
          newNavigationStack = [
            ...newNavigationStack,
            { type: 'sub', label: subcategory },
          ];
          setNavigationStack(newNavigationStack);

          productsForCurrentLevel = productsForCurrentLevel.filter(
            (p) =>
              p.category_hierarchy?.[1] === subcategory ||
              p.properties?.some((prop) => prop.title === subcategory)
          );
          console.log(
            `Filtered to ${productsForCurrentLevel.length} products for subcategory '${subcategory}'`
          );
          setProducts(productsForCurrentLevel);
        }

        // 6. Handle Sub-Subcategory (if present)
        if (subsubcategory) {
          console.log('Handling sub-subcategory:', subsubcategory);
          if (
            tab === 'Azərbaycan Dilində Kitablar' &&
            subcategory === 'Bədii Ədəbiyyat'
          ) {
            if (subsubcategory === 'Azərbaycan Və Dünya Klassikası')
              setOpenAzBediiKlassika(true);
            else if (subsubcategory === 'Müasir Azərbaycan Ədəbiyyatı')
              setOpenAzBediiMuasirAz(true);
            else if (subsubcategory === 'Müasir Xarici Nəşrlər')
              setOpenAzBediiMuasirXarici(true);
            else if (subsubcategory === 'Poeziya') setOpenAzBediiPoeziya(true);
            else if (subsubcategory === 'Detektivlər. Trillerlər')
              setOpenAzBediiDetektiv(true);
          } else if (
            tab === 'Azərbaycan Dilində Kitablar' &&
            subcategory === 'Uşaq Ədəbiyyatı'
          ) {
            if (subsubcategory === 'Uşaqlar Üçün Bədii Ədəbiyyat')
              setOpenAzUşaqBedii(true);
            else if (subsubcategory === 'Boyamalar')
              setOpenAzUşaqBoyamalar(true);
          } else if (
            tab === 'Azərbaycan Dilində Kitablar' &&
            subcategory === 'Qeyri-Bədii Ədəbiyyat'
          ) {
            if (subsubcategory === 'Tarix. Hüquq')
              setOpenAzQeyriBediiTarix(true);
          } else if (
            tab === 'Türk Dilində Kitablar' &&
            subcategory === 'Bədii Ədəbiyyat'
          ) {
            if (subsubcategory === 'Dünya Və Türk Klassikası')
              setOpenTrBediiKlassika(true);
            else if (subsubcategory === 'Yeni Türk nəşrləri')
              setOpenTrBediiYeni(true);
          } else if (
            tab === 'Türk Dilində Kitablar' &&
            subcategory === 'Türk Dilində Uşaq Ədəbiyyatı'
          ) {
            if (subsubcategory === 'Ensiklopediyalar. Təlim')
              setOpenTrUsaqEnsiklopediya(true);
          } else if (
            tab === 'İngilis Dilində Kitablar' &&
            subcategory === 'Qeyri-Bədii Ədəbiyyat'
          ) {
            if (subsubcategory === 'Xarici dillər və hazırlıq')
              setOpenEnQeyriBediiXariciDil(true);
          } else if (
            tab === 'İngilis Dilində Kitablar' &&
            subcategory === 'İngilis Dilində Bədii Ədəbiyyat'
          ) {
            if (subsubcategory === 'Detektiv və trillerlər')
              setOpenEnBediiDetektiv(true);
          } else if (
            tab === 'Rus Dilində Kitablar' &&
            subcategory === 'Bədii Ədəbiyyat'
          ) {
            if (subsubcategory === 'Müasir Xarici Nəşr')
              setOpenRuBediiMuasirXarici(true);
            else if (subsubcategory === 'Azərbaycan Ədəbiyyatı Rus Dilində')
              setOpenRuBediiAzRus(true);
            else if (subsubcategory === 'Fantastika')
              setOpenRuBediiFantastika(true);
          } else if (
            tab === 'Rus Dilində Kitablar' &&
            subcategory === 'Uşaq Ədəbiyyatı'
          ) {
            if (subsubcategory === 'Ensiklopediyalar')
              setOpenRuUsaqEnsiklopediya(true);
            else if (subsubcategory === 'Uşaqlar Üçün Bədii Ədəbiyyat')
              setOpenRuUsaqBedii(true);
            else if (subsubcategory === 'Öyrədici vəsaitlər')
              setOpenRuUsaqOyrədici(true);
          } else if (
            tab === 'Fransız və Alman dilində kitablar' &&
            subcategory === 'Bədii Ədəbiyyat'
          ) {
            if (subsubcategory === 'Müasir Xarici Nəşr')
              setOpenFrDeBediiMuasirXarici(true);
            else if (subsubcategory === 'Kinoromanlar')
              setOpenFrDeBediiKinoroman(true);
            else if (subsubcategory === 'Sevgi Romanları')
              setOpenFrDeBediiSevgi(true);
            else if (subsubcategory === 'Detektivlər. Trillerlər')
              setOpenFrDeBediiDetektiv(true);
            else if (subsubcategory === 'Müasir Xarici Nəşrlər')
              setOpenFrDeBediiMüasirXaricilər(true);
            else if (subsubcategory === 'Tarixi Romanlar')
              setOpenFrDeBediiTarixi(true);
          } else if (
            tab === 'Fransız və Alman dilində kitablar' &&
            subcategory === 'Uşaq Ədəbiyyatı'
          ) {
            if (subsubcategory === 'Nağıllar') setOpenFrDeUsaqNagilar(true);
            else if (subsubcategory === 'Uşaqlar Üçün Bədii Ədəbiyyat')
              setOpenFrDeUsaqBedii(true);
          } else if (
            tab === 'Fransız və Alman dilində kitablar' &&
            subcategory === 'Qeyri-Bədii Ədəbiyyat'
          ) {
            if (subsubcategory === 'Psixologiya. Ezoterika')
              setOpenFrDeQeyriBediiPsixologiya(true);
            else if (subsubcategory === 'Fəlsəfə və Elm')
              setOpenFrDeQeyriBediiFəlsəfə(true);
            else if (subsubcategory === 'Tibb, sağlamlıq')
              setOpenFrDeQeyriBediiTibb(true);
            else if (subsubcategory === 'Xarici dillər və hazırlıq')
              setOpenFrDeQeyriBediiXariciDilHazırlıq(true);
            else if (subsubcategory === 'Memuarlar. Bioqrafiyalar. Aforizmlər')
              setOpenFrDeQeyriBediiMemuar(true);
            else if (subsubcategory === 'Hazırlıq. Xarici dil. Lüğətlər')
              setOpenFrDeQeyriBediiHazırlıq(true);
          }

          // Update navigation stack
          newNavigationStack = [
            ...newNavigationStack,
            { type: 'subsub', label: subsubcategory },
          ];
          setNavigationStack(newNavigationStack);

          // Filter products for sub-subcategory (from the products already loaded for subcategory)
          productsForCurrentLevel = productsForCurrentLevel.filter(
            (p) =>
              p.category_hierarchy?.[2] === subsubcategory ||
              p.properties?.some((prop) => prop.title === subsubcategory)
          );
          console.log(
            `Filtered to ${productsForCurrentLevel.length} products for sub-subcategory '${subsubcategory}'`
          );
          setProducts(productsForCurrentLevel);
        }
      } catch (error) {
        console.error('Error loading products based on URL:', error);
        setProducts([]); // Show empty list on error
        // Optionally update navigation stack to reflect the error state
      } finally {
        setLoading(false);
      }
    };

    // Only run if initial data (allProducts, categories) is loaded
    if (allProducts.length > 0 && categories.length > 0) {
      loadProductsForUrl();
    } else {
      console.log(
        'Waiting for initial data load before processing URL params.'
      );
    }
  }, [location.search, allProducts, categories]); // Re-run when URL or base data changes

  // --- Modify Navigation Handler Functions ---

  // Handle main category click
  const handleCategoryClick = async (category) => {
    // Reset relevant sub-states if needed (optional, depends on UI behavior)
    // reset...States();

    setLoading(true);
    try {
      console.log('Navigating to main category:', category);
      let productsData = [];

      if (category.id) {
        // --- Fetch products using the service ---
        productsData = await fetchProductsByCategory(category.id);
        console.log(
          `Fetched ${productsData.length} products for category ID ${category.id}`
        );
      } else {
        // Fallback filtering if ID is somehow missing
        productsData = allProducts.filter(
          (p) =>
            p.category_id === category.id ||
            p.category_hierarchy?.[0] === category.category ||
            p.properties?.some((prop) => prop.title === category.category)
        );
        console.log(
          `Filtered ${productsData.length} products for category '${category.category}' (ID missing)`
        );
      }

      setProducts(productsData);
      // Update navigation stack
      setNavigationStack((prev) => [
        { type: 'root', label: 'Kataloq' },
        { type: 'main', label: category.category, id: category.id },
      ]);

      // --- Update URL using navigate ---
      navigate(`/collection/all?tab=${encodeURIComponent(category.category)}`, {
        replace: true,
      });
    } catch (err) {
      console.error(
        `Error fetching products for category '${category?.category}' (ID: ${category?.id}):`,
        err
      );
      setProducts([]); // Show empty list on error
      // Update URL even on error to reflect the attempted navigation?
      // navigate(`/collection/all?tab=${encodeURIComponent(category.category)}`, { replace: true });
    } finally {
      setLoading(false);
    }
  };

  // Handle subcategory click
  const handleSubCategoryClick = (subcategoryName) => {
    console.log('Navigating to subcategory:', subcategoryName);
    // Find the main category from the current navigation stack
    const mainLevel = navigationStack.find((item) => item.type === 'main');
    if (!mainLevel) {
      console.warn(
        'Cannot navigate to subcategory without a main category in stack'
      );
      return;
    }

    // --- Filter products based on the current main category's products and the new subcategory ---
    // Assumes `products` currently holds the products for the main category
    const filteredProducts = products.filter(
      (p) =>
        p.category_hierarchy?.[1] === subcategoryName ||
        p.properties?.some((prop) => prop.title === subcategoryName)
    );

    setProducts(filteredProducts);
    // Update navigation stack
    setNavigationStack((prev) => [
      ...prev,
      { type: 'sub', label: subcategoryName },
    ]);

    // --- Update URL using navigate ---
    navigate(
      `/collection/all?tab=${encodeURIComponent(mainLevel.label)}&subcategory=${encodeURIComponent(subcategoryName)}`,
      { replace: true }
    );

    if (mainLevel.label === 'Azərbaycan Dilində Kitablar') {
      if (subcategoryName === 'Bədii Ədəbiyyat') setOpenAzBedii(true);
      else if (subcategoryName === 'Uşaq Ədəbiyyatı') setOpenAzUsaq(true);
      else if (subcategoryName === 'Qeyri-Bədii Ədəbiyyat')
        setOpenAzQeyriBedii(true);
      resetAzSubStates();
      if (subcategoryName === 'Bədii Ədəbiyyat') setOpenAzBedii(true);
      else if (subcategoryName === 'Uşaq Ədəbiyyatı') setOpenAzUsaq(true);
      else if (subcategoryName === 'Qeyri-Bədii Ədəbiyyat')
        setOpenAzQeyriBedii(true);
    } else if (mainLevel.label === 'Türk Dilində Kitablar') {
      if (subcategoryName === 'Bədii Ədəbiyyat') setOpenTrBedii(true);
      else if (subcategoryName === 'Türk Dilində Uşaq Ədəbiyyatı')
        setOpenTrUsaq(true);
      resetTrSubStates();
      if (subcategoryName === 'Bədii Ədəbiyyat') setOpenTrBedii(true);
      else if (subcategoryName === 'Türk Dilində Uşaq Ədəbiyyatı')
        setOpenTrUsaq(true);
    } else if (mainLevel.label === 'İnilis Dilində Kitablar') {
      if (subcategoryName === 'Qeyri-Bədii Ədəbiyyat')
        setOpenEnQeyriBedii(true);
      else if (subcategoryName === 'Xarici dillər və hazırlıq')
        setOpenEnXaricidillər(true);
      resetEnSubStates();
      if (subcategoryName === 'Qeyri-Bədii Ədəbiyyat')
        setOpenEnQeyriBedii(true);
      else if (subcategoryName === 'Xarici dillər və hazırlıq')
        setOpenEnXaricidillər(true);
    } else if (mainLevel.label === 'Rus Dilində Kitablar') {
      if (subcategoryName === 'Bədii Ədəbiyyat') setOpenRuBedii(true);
      else if (subcategoryName === 'Uşaq Ədəbiyyatı') setOpenRuUsaq(true);
      resetRuSubStates();
      if (subcategoryName === 'Bədii Ədəbiyyat') setOpenRuBedii(true);
      else if (subcategoryName === 'Uşaq Ədəbiyyatı') setOpenRuUsaq(true);
    } else if (mainLevel.label === 'Fransız və Alman dilində kitablar') {
      if (subcategoryName === 'Bədii Ədəbiyyat') setOpenFrDeBedii(true);
      else if (subcategoryName === 'Uşaq Ədəbiyyatı') setOpenFrDeUsaq(true);
      else if (subcategoryName === 'Qeyri-Bədii Ədəbiyyat')
        setOpenFrDeQeyriBedii(true);
      resetFrDeSubStates();
      if (subcategoryName === 'Bədii Ədəbiyyat') setOpenFrDeBedii(true);
      else if (subcategoryName === 'Uşaq Ədəbiyyatı') setOpenFrDeUsaq(true);
      else if (subcategoryName === 'Qeyri-Bədii Ədəbiyyat')
        setOpenFrDeQeyriBedii(true);
    }
  };

  // Handle sub-subcategory click
  const handleSubSubCategoryClick = (subSubcategoryName) => {
    console.log('Navigating to sub-subcategory:', subSubcategoryName);
    // Find the main and sub categories from the current navigation stack
    const mainLevel = navigationStack.find((item) => item.type === 'main');
    const subLevel = navigationStack.find((item) => item.type === 'sub');
    if (!mainLevel || !subLevel) {
      console.warn(
        'Cannot navigate to sub-subcategory without main and sub categories in stack'
      );
      return;
    }

    // --- Filter products based on the current subcategory's products and the new sub-subcategory ---
    // Assumes `products` currently holds the products for the subcategory
    const filteredProducts = products.filter(
      (p) =>
        p.category_hierarchy?.[2] === subSubcategoryName ||
        p.properties?.some((prop) => prop.title === subSubcategoryName)
    );

    setProducts(filteredProducts);
    // Update navigation stack
    setNavigationStack((prev) => [
      ...prev,
      { type: 'subsub', label: subSubcategoryName },
    ]);

    // --- Update URL using navigate ---
    navigate(
      `/collection/all?tab=${encodeURIComponent(mainLevel.label)}&subcategory=${encodeURIComponent(subLevel.label)}&subsubcategory=${encodeURIComponent(subSubcategoryName)}`,
      { replace: true }
    );

    // --- Set relevant UI state flags ---
    if (
      mainLevel.label === 'Azərbaycan Dilində Kitablar' &&
      subLevel.label === 'Bədii Ədəbiyyat'
    ) {
      resetAzBediiSubSubStates();
      if (subSubcategoryName === 'Azərbaycan Və Dünya Klassikası')
        setOpenAzBediiKlassika(true);
      else if (subSubcategoryName === 'Müasir Azərbaycan Ədəbiyyatı')
        setOpenAzBediiMuasirAz(true);
      else if (subSubcategoryName === 'Müasir Xarici Nəşrlər')
        setOpenAzBediiMuasirXarici(true);
      else if (subSubcategoryName === 'Poeziya') setOpenAzBediiPoeziya(true);
      else if (subSubcategoryName === 'Detektivlər. Trillerlər')
        setOpenAzBediiDetektiv(true);
    } else if (
      mainLevel.label === 'Azərbaycan Dilində Kitablar' &&
      subLevel.label === 'Uşaq Ədəbiyyatı'
    ) {
      if (subSubcategoryName === 'Uşaqlar Üçün Bədii Ədəbiyyat')
        setOpenAzUşaqBedii(true);
      else if (subSubcategoryName === 'Boyamalar') setOpenAzUşaqBoyamalar(true);
    } else if (
      mainLevel.label === 'Azərbaycan Dilində Kitablar' &&
      subLevel.label === 'Qeyri-Bədii Ədəbiyyat'
    ) {
      if (subSubcategoryName === 'Tarix. Hüquq') setOpenAzQeyriBediiTarix(true);
    } else if (
      mainLevel.label === 'Türk Dilində Kitablar' &&
      subLevel.label === 'Bədii Ədəbiyyat'
    ) {
      if (subSubcategoryName === 'Dünya Və Türk Klassikası')
        setOpenTrBediiKlassika(true);
      else if (subSubcategoryName === 'Yeni Türk nəşrləri')
        setOpenTrBediiYeni(true);
    } else if (
      mainLevel.label === 'Türk Dilində Kitablar' &&
      subLevel.label === 'Türk Dilində Uşaq Ədəbiyyatı'
    ) {
      if (subSubcategoryName === 'Ensiklopediyalar. Təlim')
        setOpenTrUsaqEnsiklopediya(true);
    } else if (
      mainLevel.label === 'İngilis Dilində Kitablar' &&
      subLevel.label === 'Qeyri-Bədii Ədəbiyyat'
    ) {
      if (subSubcategoryName === 'Xarici dillər və hazırlıq')
        setOpenEnQeyriBediiXariciDil(true);
    } else if (
      mainLevel.label === 'İngilis Dilində Kitablar' &&
      subLevel.label === 'İngilis Dilində Bədii Ədəbiyyat'
    ) {
      if (subSubcategoryName === 'Detektiv və trillerlər')
        setOpenEnBediiDetektiv(true);
    } else if (
      mainLevel.label === 'Rus Dilində Kitablar' &&
      subLevel.label === 'Bədii Ədəbiyyat'
    ) {
      if (subSubcategoryName === 'Müasir Xarici Nəşr')
        setOpenRuBediiMuasirXarici(true);
      else if (subSubcategoryName === 'Azərbaycan Ədəbiyyatı Rus Dilində')
        setOpenRuBediiAzRus(true);
      else if (subSubcategoryName === 'Fantastika')
        setOpenRuBediiFantastika(true);
    } else if (
      mainLevel.label === 'Rus Dilində Kitablar' &&
      subLevel.label === 'Uşaq Ədəbiyyatı'
    ) {
      if (subSubcategoryName === 'Ensiklopediyalar')
        setOpenRuUsaqEnsiklopediya(true);
      else if (subSubcategoryName === 'Uşaqlar Üçün Bədii Ədəbiyyat')
        setOpenRuUsaqBedii(true);
      else if (subSubcategoryName === 'Öyrədici vəsaitlər')
        setOpenRuUsaqOyrədici(true);
    } else if (
      mainLevel.label === 'Fransız və Alman dilində kitablar' &&
      subLevel.label === 'Bədii Ədəbiyyat'
    ) {
      if (subSubcategoryName === 'Müasir Xarici Nəşr')
        setOpenFrDeBediiMuasirXarici(true);
      else if (subSubcategoryName === 'Kinoromanlar')
        setOpenFrDeBediiKinoroman(true);
      else if (subSubcategoryName === 'Sevgi Romanları')
        setOpenFrDeBediiSevgi(true);
      else if (subSubcategoryName === 'Detektivlər. Trillerlər')
        setOpenFrDeBediiDetektiv(true);
      else if (subSubcategoryName === 'Müasir Xarici Nəşrlər')
        setOpenFrDeBediiMüasirXaricilər(true);
      else if (subSubcategoryName === 'Tarixi Romanlar')
        setOpenFrDeBediiTarixi(true);
    } else if (
      mainLevel.label === 'Fransız və Alman dilində kitablar' &&
      subLevel.label === 'Uşaq Ədəbiyyatı'
    ) {
      if (subSubcategoryName === 'Nağıllar') setOpenFrDeUsaqNagilar(true);
      else if (subSubcategoryName === 'Uşaqlar Üçün Bədii Ədəbiyyat')
        setOpenFrDeUsaqBedii(true);
    } else if (
      mainLevel.label === 'Fransız və Alman dilində kitablar' &&
      subLevel.label === 'Qeyri-Bədii Ədəbiyyat'
    ) {
      if (subSubcategoryName === 'Psixologiya. Ezoterika')
        setOpenFrDeQeyriBediiPsixologiya(true);
      else if (subSubcategoryName === 'Fəlsəfə və Elm')
        setOpenFrDeQeyriBediiFəlsəfə(true);
      else if (subSubcategoryName === 'Tibb, sağlamlıq')
        setOpenFrDeQeyriBediiTibb(true);
      else if (subSubcategoryName === 'Xarici dillər və hazırlıq')
        setOpenFrDeQeyriBediiXariciDilHazırlıq(true);
      else if (subSubcategoryName === 'Memuarlar. Bioqrafiyalar. Aforizmlər')
        setOpenFrDeQeyriBediiMemuar(true);
      else if (subSubcategoryName === 'Hazırlıq. Xarici dil. Lüğətlər')
        setOpenFrDeQeyriBediiHazırlıq(true);
    }
  };

  // --- Functions to navigate and set state for MAIN CATEGORIES ---
  const showAzərbaycanDilindəKitablar = () => {
    resetAllStates();
    setOpenAzDil(true);
    navigate('/collection/all?tab=Azərbaycan Dilində Kitablar', {
      replace: true,
    });
  };

  const showTrDilindəKitablar = () => {
    resetAllStates();
    setOpenTrDil(true);
    navigate('/collection/all?tab=Türk Dilində Kitablar', { replace: true });
  };

  const showIngilisDilindəKitablar = () => {
    resetAllStates();
    setOpenEnDil(true);
    navigate('/collection/all?tab=İngilis Dilində Kitablar', { replace: true });
  };

  const showRusDilindəKitablar = () => {
    resetAllStates();
    setOpenRuDil(true);
    navigate('/collection/all?tab=Rus Dilində Kitablar', { replace: true });
  };

  const showFransızAlmanDilindəKitablar = () => {
    resetAllStates();
    setOpenFrDeDil(true);
    navigate('/collection/all?tab=Fransız və Alman Dilində Kitablar', {
      replace: true,
    });
  };

  // --- Functions to navigate and set state for SUBCATEGORIES ---
  // Azərbaycan Subcategories
  const showAzBediiEdəbiyyat = () => {
    resetAzSubStates();
    setOpenAzDil(true);
    setOpenAzBedii(true);
    navigate(
      '/collection/all?tab=Azərbaycan Dilində Kitablar/Bədii Ədəbiyyat',
      { replace: true }
    );
  };

  const showAzUsaqEdəbiyyatı = () => {
    resetAzSubStates();
    setOpenAzDil(true);
    setOpenAzUsaq(true);
    navigate(
      '/collection/all?tab=Azərbaycan Dilində Kitablar/Uşaq Ədəbiyyatı',
      { replace: true }
    );
  };

  const showAzQeyriBediiEdəbiyyat = () => {
    resetAzSubStates();
    setOpenAzDil(true);
    setOpenAzQeyriBedii(true);
    navigate(
      '/collection/all?tab=Azərbaycan Dilində Kitablar/Qeyri-Bədii Ədəbiyyat',
      { replace: true }
    );
  };

  // Türk Subcategories
  const showTrBediiEdəbiyyat = () => {
    resetTrSubStates();
    setOpenTrDil(true);
    setOpenTrBedii(true);
    navigate('/collection/all?tab=Türk Dilində Kitablar/Bədii Ədəbiyyat', {
      replace: true,
    });
  };

  const showTrUsaqEdəbiyyatı = () => {
    resetTrSubStates();
    setOpenTrDil(true);
    setOpenTrUsaq(true);
    navigate(
      '/collection/all?tab=Türk Dilində Kitablar/Türk Dilində Uşaq Ədəbiyyatı',
      { replace: true }
    );
  };

  // Enilis Subcategories
  const showEnQeyriBediiEdəbiyyat = () => {
    resetEnSubStates();
    setOpenEnDil(true);
    setOpenEnQeyriBedii(true);
    navigate(
      '/collection/all?tab=İngilis Dilində Kitablar/Qeyri-Bədii Ədəbiyyat',
      { replace: true }
    );
  };

  const showEnBediiEdəbiyyat = () => {
    resetEnSubStates();
    setOpenEnDil(true);
    setOpenEnBedii(true);
    navigate(
      '/collection/all?tab=İngilis Dilində Kitablar/Enilis Dilində Bədii Ədəbiyyat',
      { replace: true }
    );
  };

  // Rus Subcategories
  const showRuBediiEdəbiyyat = () => {
    resetRuSubStates();
    setOpenRuDil(true);
    setOpenRuBedii(true);
    navigate('/collection/all?tab=Rus Dilində Kitablar/Bədii Ədəbiyyat', {
      replace: true,
    });
  };

  const showRuUsaqEdəbiyyatı = () => {
    resetRuSubStates();
    setOpenRuDil(true);
    setOpenRuUsaq(true);
    navigate('/collection/all?tab=Rus Dilində Kitablar/Uşaq Ədəbiyyatı', {
      replace: true,
    });
  };

  // Fransız/Alman Subcategories
  const showFrDeBediiEdəbiyyat = () => {
    resetFrDeSubStates();
    setOpenFrDeDil(true);
    setOpenFrDeBedii(true);
    navigate(
      '/collection/all?tab=Fransız və Alman Dilində Kitablar/Bədii Ədəbiyyat',
      { replace: true }
    );
  };

  const showFrDeUsaqEdəbiyyatı = () => {
    resetFrDeSubStates();
    setOpenFrDeDil(true);
    setOpenFrDeUsaq(true);
    navigate(
      '/collection/all?tab=Fransız və Alman Dilində Kitablar/Uşaq Ədəbiyyatı',
      { replace: true }
    );
  };

  const showFrDeQeyriBediiEdəbiyyat = () => {
    resetFrDeSubStates();
    setOpenFrDeDil(true);
    setOpenFrDeQeyriBedii(true);
    navigate(
      '/collection/all?tab=Fransız və Alman Dilində Kitablar/Qeyri-Bədii Ədəbiyyat',
      { replace: true }
    );
  };

  // --- Functions to navigate and set state for SUB-SUBCATEGORIES ---
  // Azərbaycan -> Bədii Ədəbiyyat
  const showAzBediiKlassika = () => {
    resetAzBediiSubSubStates();
    setOpenAzDil(true);
    setOpenAzBedii(true);
    setOpenAzBediiKlassika(true);
    navigate(
      '/collection/all?tab=Azərbaycan Dilində Kitablar&subcategory=Bədii Ədəbiyyat&subsubcategory=Azərbaycan Və Dünya Klassikası',
      { replace: true }
    );
  };

  const showAzBediiMuasirAz = () => {
    resetAzBediiSubSubStates();
    setOpenAzDil(true);
    setOpenAzBedii(true);
    setOpenAzBediiMuasirAz(true);
    navigate(
      '/collection/all?tab=Azərbaycan Dilində Kitablar&subcategory=Bədii Ədəbiyyat&subsubcategory=Müasir Azərbaycan Ədəbiyyatı',
      { replace: true }
    );
  };

  const showAzBediiMuasirXarici = () => {
    resetAzBediiSubSubStates();
    setOpenAzDil(true);
    setOpenAzBedii(true);
    setOpenAzBediiMuasirXarici(true);
    navigate(
      '/collection/all?tab=Azərbaycan Dilində Kitablar&subcategory=Bədii Ədəbiyyat&subsubcategory=Müasir Xarici Nəşrlər',
      { replace: true }
    );
  };

  const showAzBediiPoeziya = () => {
    resetAzBediiSubSubStates();
    setOpenAzDil(true);
    setOpenAzBedii(true);
    setOpenAzBediiPoeziya(true);
    navigate(
      '/collection/all?tab=Azərbaycan Dilində Kitablar&subcategory=Bədii Ədəbiyyat&subsubcategory=Poeziya',
      { replace: true }
    );
  };

  const showAzBediiDetektiv = () => {
    resetAzBediiSubSubStates();
    setOpenAzDil(true);
    setOpenAzBedii(true);
    setOpenAzBediiDetektiv(true);
    navigate(
      '/collection/all?tab=Azərbaycan Dilində Kitablar&subcategory=Bədii Ədəbiyyat&subsubcategory=Detektivlər. Trillerlər',
      { replace: true }
    );
  };

  // Azərbaycan -> Uşaq Ədəbiyyatı
  const showAzUsaqBedii = () => {
    resetAzUsaqSubSubStates();
    setOpenAzDil(true);
    setOpenAzUsaq(true);
    setOpenAzUsaqBedii(true);
    navigate(
      '/collection/all?tab=Azərbaycan Dilində Kitablar&subcategory=Uşaq Ədəbiyyatı&subsubcategory=Uşaqlar Üçün Bədii Ədəbiyyat',
      { replace: true }
    );
  };

  const showAzUsaqBoyamalar = () => {
    resetAzUsaqSubSubStates();
    setOpenAzDil(true);
    setOpenAzUsaq(true);
    setOpenAzUsaqBoyamalar(true);
    navigate(
      '/collection/all?tab=Azərbaycan Dilində Kitablar&subcategory=Uşaq Ədəbiyyatı&subsubcategory=Boyamalar',
      { replace: true }
    );
  };

  // Azərbaycan -> Qeyri-Bədii Ədəbiyyat
  const showAzQeyriBediiTarix = () => {
    resetAzQeyriBediiSubSubStates();
    setOpenAzDil(true);
    setOpenAzQeyriBedii(true);
    setOpenAzQeyriBediiTarix(true);
    navigate(
      '/collection/all?tab=Azərbaycan Dilində Kitablar&subcategory=Qeyri-Bədii Ədəbiyyat&subsubcategory=Tarix. Hüquq',
      { replace: true }
    );
  };

  // Türk -> Bədii Ədəbiyyat
  const showTrBediiKlassika = () => {
    resetTrBediiSubSubStates();
    setOpenTrDil(true);
    setOpenTrBedii(true);
    setOpenTrBediiKlassika(true);
    navigate(
      '/collection/all?tab=Türk Dilində Kitablar&subcategory=Bədii Ədəbiyyat&subsubcategory=Dünya Və Türk Klassikası',
      { replace: true }
    );
  };

  const showTrBediiYeni = () => {
    resetTrBediiSubSubStates();
    setOpenTrDil(true);
    setOpenTrBedii(true);
    setOpenTrBediiYeni(true);
    navigate(
      '/collection/all?tab=Türk Dilində Kitablar&subcategory=Bədii Ədəbiyyat&subsubcategory=Yeni Türk nəşrləri',
      { replace: true }
    );
  };

  // Türk -> Türk Dilində Uşaq Ədəbiyyatı
  const showTrUsaqEnsiklopediya = () => {
    resetTrUsaqSubSubStates();
    setOpenTrDil(true);
    setOpenTrUsaq(true);
    setOpenTrUsaqEnsiklopediya(true);
    navigate(
      '/collection/all?tab=Türk Dilində Kitablar&subcategory=Türk Dilində Uşaq Ədəbiyyatı&subsubcategory=Ensiklopediyalar. Təlim',
      { replace: true }
    );
  };

  // Enilis -> Qeyri-Bədii Ədəbiyyat
  const showEnQeyriBediiXariciDil = () => {
    resetEnQeyriBediiSubSubStates();
    setOpenEnDil(true);
    setOpenEnQeyriBedii(true);
    setOpenEnQeyriBediiXariciDil(true);
    navigate(
      '/collection/all?tab=İngilis Dilində Kitablar&subcategory=Qeyri-Bədii Ədəbiyyat&subsubcategory=Xarici dillər və hazırlıq',
      { replace: true }
    );
  };

  // Enilis -> Enilis Dilində Bədii Ədəbiyyat
  const showEnBediiDetektiv = () => {
    resetEnBediiSubSubStates();
    setOpenEnDil(true);
    setOpenEnBedii(true);
    setOpenEnBediiDetektiv(true);
    navigate(
      '/collection/all?tab=İngilis Dilində Kitablar&subcategory=Enilis Dilində Bədii Ədəbiyyat&subsubcategory=Detektiv və trillerlər',
      { replace: true }
    );
  };

  // Rus -> Bədii Ədəbiyyat
  const showRuBediiMuasirXarici = () => {
    resetRuBediiSubSubStates();
    setOpenRuDil(true);
    setOpenRuBedii(true);
    setOpenRuBediiMuasirXarici(true);
    navigate(
      '/collection/all?tab=Rus Dilində Kitablar&subcategory=Bədii Ədəbiyyat&subsubcategory=Müasir Xarici Nəşr',
      { replace: true }
    );
  };

  const showRuBediiAzRus = () => {
    resetRuBediiSubSubStates();
    setOpenRuDil(true);
    setOpenRuBedii(true);
    setOpenRuBediiAzRus(true);
    navigate(
      '/collection/all?tab=Rus Dilində Kitablar&subcategory=Bədii Ədəbiyyat&subsubcategory=Azərbaycan Ədəbiyyatı Rus Dilində',
      { replace: true }
    );
  };

  const showRuBediiFantastika = () => {
    resetRuBediiSubSubStates();
    setOpenRuDil(true);
    setOpenRuBedii(true);
    setOpenRuBediiFantastika(true);
    navigate(
      '/collection/all?tab=Rus Dilində Kitablar&subcategory=Bədii Ədəbiyyat&subsubcategory=Fantastika',
      { replace: true }
    );
  };

  // Rus -> Uşaq Ədəbiyyatı
  const showRuUsaqEnsiklopediya = () => {
    resetRuUsaqSubSubStates();
    setOpenRuDil(true);
    setOpenRuUsaq(true);
    setOpenRuUsaqEnsiklopediya(true);
    navigate(
      '/collection/all?tab=Rus Dilində Kitablar&subcategory=Uşaq Ədəbiyyatı&subsubcategory=Ensiklopediyalar',
      { replace: true }
    );
  };

  const showRuUsaqBedii = () => {
    resetRuUsaqSubSubStates();
    setOpenRuDil(true);
    setOpenRuUsaq(true);
    setOpenRuUsaqBedii(true);
    navigate(
      '/collection/all?tab=Rus Dilində Kitablar&subcategory=Uşaq Ədəbiyyatı&subsubcategory=Uşaqlar Üçün Bədii Ədəbiyyat',
      { replace: true }
    );
  };

  const showRuUsaqOyrədici = () => {
    resetRuUsaqSubSubStates();
    setOpenRuDil(true);
    setOpenRuUsaq(true);
    setOpenRuUsaqOyrədici(true);
    navigate(
      '/collection/all?tab=Rus Dilində Kitablar&subcategory=Uşaq Ədəbiyyatı&subsubcategory=Öyrədici vəsaitlər',
      { replace: true }
    );
  };

  // Fransız/Alman -> Bədii Ədəbiyyat
  const showFrDeBediiMuasirXarici = () => {
    resetFrDeBediiSubSubStates();
    setOpenFrDeDil(true);
    setOpenFrDeBedii(true);
    setOpenFrDeBediiMuasirXarici(true);
    navigate(
      '/collection/all?tab=Fransız və Alman Dilində Kitablar&subcategory=Bədii Ədəbiyyat&subsubcategory=Müasir Xarici Nəşr',
      { replace: true }
    );
  };

  const showFrDeBediiKinoroman = () => {
    resetFrDeBediiSubSubStates();
    setOpenFrDeDil(true);
    setOpenFrDeBedii(true);
    setOpenFrDeBediiKinoroman(true);
    navigate(
      '/collection/all?tab=Fransız və Alman Dilində Kitablar&subcategory=Bədii Ədəbiyyat&subsubcategory=Kinoromanlar',
      { replace: true }
    );
  };

  const showFrDeBediiSevgi = () => {
    resetFrDeBediiSubSubStates();
    setOpenFrDeDil(true);
    setOpenFrDeBedii(true);
    setOpenFrDeBediiSevgi(true);
    navigate(
      '/collection/all?tab=Fransız və Alman Dilində Kitablar&subcategory=Bədii Ədəbiyyat&subsubcategory=Sevgi Romanları',
      { replace: true }
    );
  };

  const showFrDeBediiDetektiv = () => {
    resetFrDeBediiSubSubStates();
    setOpenFrDeDil(true);
    setOpenFrDeBedii(true);
    setOpenFrDeBediiDetektiv(true);
    navigate(
      '/collection/all?tab=Fransız və Alman Dilində Kitablar&subcategory=Bədii Ədəbiyyat&subsubcategory=Detektivlər. Trillerlər',
      { replace: true }
    );
  };

  const showFrDeBediiMüasirXaricilər = () => {
    resetFrDeBediiSubSubStates();
    setOpenFrDeDil(true);
    setOpenFrDeBedii(true);
    setOpenFrDeBediiMüasirXaricilər(true);
    navigate(
      '/collection/all?tab=Fransız və Alman Dilində Kitablar&subcategory=Bədii Ədəbiyyat&subsubcategory=Müasir Xarici Nəşrlər',
      { replace: true }
    );
  };

  const showFrDeBediiTarixi = () => {
    resetFrDeBediiSubSubStates();
    setOpenFrDeDil(true);
    setOpenFrDeBedii(true);
    setOpenFrDeBediiTarixi(true);
    navigate(
      '/collection/all?tab=Fransız və Alman Dilində Kitablar&subcategory=Bədii Ədəbiyyat&subsubcategory=Tarixi Romanlar',
      { replace: true }
    );
  };

  // Fransız/Alman -> Uşaq Ədəbiyyatı
  const showFrDeUsaqNagilar = () => {
    resetFrDeUsaqSubSubStates();
    setOpenFrDeDil(true);
    setOpenFrDeUsaq(true);
    setOpenFrDeUsaqNagilar(true);
    navigate(
      '/collection/all?tab=Fransız və Alman Dilində Kitablar&subcategory=Uşaq Ədəbiyyatı&subsubcategory=Nağıllar',
      { replace: true }
    );
  };

  const showFrDeUsaqBedii = () => {
    resetFrDeUsaqSubSubStates();
    setOpenFrDeDil(true);
    setOpenFrDeUsaq(true);
    setOpenFrDeUsaqBedii(true);
    navigate(
      '/collection/all?tab=Fransız və Alman Dilində Kitablar&subcategory=Uşaq Ədəbiyyatı&subsubcategory=Uşaqlar Üçün Bədii Ədəbiyyat',
      { replace: true }
    );
  };

  // Fransız/Alman -> Qeyri-Bədii Ədəbiyyat
  const showFrDeQeyriBediiPsixologiya = () => {
    resetFrDeQeyriBediiSubSubStates();
    setOpenFrDeDil(true);
    setOpenFrDeQeyriBedii(true);
    setOpenFrDeQeyriBediiPsixologiya(true);
    navigate(
      '/collection/all?tab=Fransız və Alman Dilində Kitablar&subcategory=Qeyri-Bədii Ədəbiyyat&subsubcategory=Psixologiya. Ezoterika',
      { replace: true }
    );
  };

  const showFrDeQeyriBediiFəlsəfə = () => {
    resetFrDeQeyriBediiSubSubStates();
    setOpenFrDeDil(true);
    setOpenFrDeQeyriBedii(true);
    setOpenFrDeQeyriBediiFəlsəfə(true);
    navigate(
      '/collection/all?tab=Fransız və Alman Dilində Kitablar&subcategory=Qeyri-Bədii Ədəbiyyat&subsubcategory=Fəlsəfə və Elm',
      { replace: true }
    );
  };

  const showFrDeQeyriBediiTibb = () => {
    resetFrDeQeyriBediiSubSubStates();
    setOpenFrDeDil(true);
    setOpenFrDeQeyriBedii(true);
    setOpenFrDeQeyriBediiTibb(true);
    navigate(
      '/collection/all?tab=Fransız və Alman Dilində Kitablar&subcategory=Qeyri-Bədii Ədəbiyyat&subsubcategory=Tibb, sağlamlıq',
      { replace: true }
    );
  };

  const showFrDeQeyriBediiXariciDilHazırlıq = () => {
    resetFrDeQeyriBediiSubSubStates();
    setOpenFrDeDil(true);
    setOpenFrDeQeyriBedii(true);
    setOpenFrDeQeyriBediiXariciDil(true);
    navigate(
      '/collection/all?tab=Fransız və Alman Dilində Kitablar&subcategory=Qeyri-Bədii Ədəbiyyat&subsubcategory=Xarici dillər və hazırlıq',
      { replace: true }
    );
  };

  const showFrDeQeyriBediiMemuar = () => {
    resetFrDeQeyriBediiSubSubStates();
    setOpenFrDeDil(true);
    setOpenFrDeQeyriBedii(true);
    setOpenFrDeQeyriBediiMemuar(true);
    navigate(
      '/collection/all?tab=Fransız və Alman Dilində Kitablar&subcategory=Qeyri-Bədii Ədəbiyyat&subsubcategory=Memuarlar. Bioqrafiyalar. Aforizmlər',
      { replace: true }
    );
  };

  const showFrDeQeyriBediiHazırlıq = () => {
    resetFrDeQeyriBediiSubSubStates();
    setOpenFrDeDil(true);
    setOpenFrDeQeyriBedii(true);
    setOpenFrDeQeyriBediiHazırlıq(true);
    navigate(
      '/collection/all?tab=Fransız və Alman Dilində Kitablar&subcategory=Qeyri-Bədii Ədəbiyyat&subsubcategory=Hazırlıq. Xarici dil. Lüğətlər',
      { replace: true }
    );
  };

  // --- Helper functions to reset specific state groups ---
  const resetAllStates = () => {
    // Reset all main category states
    setOpenAzDil(false);
    setOpenTrDil(false);
    setOpenEnDil(false);
    setOpenRuDil(false);
    setOpenFrDeDil(false);

    // Reset all subcategory states
    resetAzSubStates();
    resetTrSubStates();
    resetEnSubStates();
    resetRuSubStates();
    resetFrDeSubStates();
  };

  const resetAzSubStates = () => {
    setOpenAzBedii(false);
    setOpenAzUsaq(false);
    setOpenAzQeyriBedii(false);
    resetAzBediiSubSubStates();
    resetAzUsaqSubSubStates();
    resetAzQeyriBediiSubSubStates();
  };

  const resetTrSubStates = () => {
    setOpenTrBedii(false);
    setOpenTrUsaq(false);
    resetTrBediiSubSubStates();
    resetTrUsaqSubSubStates();
  };

  const resetEnSubStates = () => {
    setOpenEnQeyriBedii(false);
    setOpenEnBedii(false);
    resetEnQeyriBediiSubSubStates();
    resetEnBediiSubSubStates();
  };

  const resetRuSubStates = () => {
    setOpenRuBedii(false);
    setOpenRuUsaq(false);
    resetRuBediiSubSubStates();
    resetRuUsaqSubSubStates();
  };

  const resetFrDeSubStates = () => {
    setOpenFrDeBedii(false);
    setOpenFrDeUsaq(false);
    setOpenFrDeQeyriBedii(false);
    resetFrDeBediiSubSubStates();
    resetFrDeUsaqSubSubStates();
    resetFrDeQeyriBediiSubSubStates();
  };

  const resetAzBediiSubSubStates = () => {
    setOpenAzBediiKlassika(false);
    setOpenAzBediiMuasirAz(false);
    setOpenAzBediiMuasirXarici(false);
    setOpenAzBediiPoeziya(false);
    setOpenAzBediiDetektiv(false);
  };

  const resetAzUsaqSubSubStates = () => {
    setOpenAzUsaqBedii(false);
    setOpenAzUsaqBoyamalar(false);
  };

  const resetAzQeyriBediiSubSubStates = () => {
    setOpenAzQeyriBediiTarix(false);
  };

  const resetTrBediiSubSubStates = () => {
    setOpenTrBediiKlassika(false);
    setOpenTrBediiYeni(false);
  };

  const resetTrUsaqSubSubStates = () => {
    setOpenTrUsaqEnsiklopediya(false);
  };

  const resetEnQeyriBediiSubSubStates = () => {
    setOpenEnQeyriBediiXariciDil(false);
  };

  const resetEnBediiSubSubStates = () => {
    setOpenEnBediiDetektiv(false);
  };

  const resetRuBediiSubSubStates = () => {
    setOpenRuBediiMuasirXarici(false);
    setOpenRuBediiAzRus(false);
    setOpenRuBediiFantastika(false);
  };

  const resetRuUsaqSubSubStates = () => {
    setOpenRuUsaqEnsiklopediya(false);
    setOpenRuUsaqBedii(false);
    setOpenRuUsaqOyrədici(false);
  };

  const resetFrDeBediiSubSubStates = () => {
    setOpenFrDeBediiMuasirXarici(false);
    setOpenFrDeBediiKinoroman(false);
    setOpenFrDeBediiSevgi(false);
    setOpenFrDeBediiDetektiv(false);
    setOpenFrDeBediiMüasirXaricilər(false);
    setOpenFrDeBediiTarixi(false);
  };

  const resetFrDeUsaqSubSubStates = () => {
    setOpenFrDeUsaqNagilar(false);
    setOpenFrDeUsaqBedii(false);
  };

  const resetFrDeQeyriBediiSubSubStates = () => {
    setOpenFrDeQeyriBediiPsixologiya(false);
    setOpenFrDeQeyriBediiFəlsəfə(false);
    setOpenFrDeQeyriBediiTibb(false);
    setOpenFrDeQeyriBediiXariciDil(false);
    setOpenFrDeQeyriBediiMemuar(false);
    setOpenFrDeQeyriBediiHazırlıq(false);
  };

  // Helper function to safely parse localStorage data
  const safeParse = (key, fallback = []) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : fallback;
    } catch (error) {
      console.error(`Failed to parse ${key}`, error);
      return fallback;
    }
  };

  // Initial data load
  useEffect(() => {
    const loadProductsAndCategories = async () => {
      try {
        const [productsData, categoriesData] = await Promise.all([
          getAllProducts(),
          getAllCategories(),
        ]);

        let productsArray = [];
        if (
          productsData &&
          typeof productsData === 'object' &&
          !Array.isArray(productsData)
        ) {
          productsArray = Object.values(productsData).flat();
        } else if (Array.isArray(productsData)) {
          productsArray = productsData;
        }

        const categoriesArray = Array.isArray(categoriesData)
          ? categoriesData
          : [];

        setAllProducts(productsArray);
        setCategories(categoriesArray);
        setProducts(productsArray);

        const prices = productsArray
          .map((p) => parseFloat(p.variants?.[0]?.price || 0))
          .filter((p) => !isNaN(p));
        const maxPrice = prices.length > 0 ? Math.max(...prices) : 100;
        setPriceRange([0, maxPrice]);
        setSliderValues([0, maxPrice]);
      } catch (err) {
        console.error('Məlumat yüklənərkən xəta:', err);
      } finally {
        setLoading(false);
      }
    };

    loadProductsAndCategories();
  }, []);

  // Load cart quantities from localStorage on mount
  useEffect(() => {
    const cart = safeParse('cartProducts');
    const quantities = {};
    cart.forEach((item) => {
      if (item?.id && typeof item.quantity === 'number') {
        quantities[item.id] = item.quantity;
      }
    });
    setCartQuantities(quantities);
  }, []);

  // Generic function to update cart in localStorage and notify other components
  const updateCartAndNotify = (product, quantityChange) => {
    const cart = safeParse('cartProducts');
    const productIndex = cart.findIndex((item) => item.id === product.id);
    let newQuantity = 0;

    if (productIndex > -1) {
      newQuantity = cart[productIndex].quantity + quantityChange;
      if (newQuantity > 0) {
        cart[productIndex].quantity = newQuantity;
      } else {
        cart.splice(productIndex, 1);
      }
    } else if (quantityChange > 0) {
      cart.push({ ...product, quantity: 1 });
      newQuantity = 1;
    }

    try {
      localStorage.setItem('cartProducts', JSON.stringify(cart));
      window.dispatchEvent(new Event('cartUpdated'));
    } catch (error) {
      console.error('Səbət saxlanılanda xəta:', error);
    }
    return newQuantity;
  };

  // Add one item to cart
  const addToCart = (product) => {
    const newQuantity = updateCartAndNotify(product, 1);
    if (newQuantity > 0) {
      setCartQuantities((prev) => ({
        ...prev,
        [product.id]: newQuantity,
      }));
    }
  };

  // Change item quantity in cart (positive or negative change)
  const handleQuantityChange = (product, change) => {
    const newQuantity = updateCartAndNotify(product, change);
    setCartQuantities((prev) => {
      const updated = { ...prev };
      if (newQuantity === 0) {
        delete updated[product.id];
      } else {
        updated[product.id] = newQuantity;
      }
      return updated;
    });
  };

  // Handle click outside modal to close it
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isModalOpen &&
        modalRef.current &&
        !modalRef.current.contains(event.target)
      ) {
        closeModal();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isModalOpen]);

  // Handle window resize
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Update slider values when price range changes
  useEffect(() => {
    setSliderValues([0, priceRange[1]]);
  }, [priceRange]);

  // Handle slider value change
  const handleSliderChange = (values) => {
    setSliderValues(values);
  };

  // Handle slider change completion (e.g., after user stops dragging)
  const handleSliderChangeComplete = (values) => {
    console.log('Seçilmiş qiymət aralığı:', values);
  };

  // Get subcategories for the current main category level
  const currentLevel = navigationStack[navigationStack.length - 1];
  const getMainLevelSubcategories = () => {
    if (currentLevel.type === 'main') {
      const mainCatId = navigationStack.find(
        (item) => item.type === 'main'
      )?.id;
      const relevantProducts = allProducts.filter(
        (p) => p.category_id === mainCatId
      );
      const subcats = [
        ...new Set(
          relevantProducts
            .flatMap((p) => [
              p.category_hierarchy?.[1],
              p.characteristics?.find((c) => c.permalink === 'label')?.title,
            ])
            .filter(Boolean)
        ),
      ];
      return subcats;
    }
    return [];
  };

  // Get sub-subcategories for the current subcategory level
  const getSubLevelSubcategories = () => {
    if (currentLevel.type === 'sub') {
      const mainCatId = navigationStack.find(
        (item) => item.type === 'main'
      )?.id;
      const subCatLabel = navigationStack.find(
        (item) => item.type === 'sub'
      )?.label;
      const relevantProducts = allProducts.filter(
        (p) =>
          p.category_id === mainCatId &&
          (p.category_hierarchy?.[1] === subCatLabel ||
            p.properties?.some((prop) => prop.title === subCatLabel))
      );
      const subsubcats = [
        ...new Set(
          relevantProducts
            .flatMap((p) => [p.category_hierarchy?.[2]])
            .filter(Boolean)
        ),
      ];
      return subsubcats;
    }
    return [];
  };

  // Extract unique themes from products
  const allThemes = [
    ...new Set(
      allProducts
        .flatMap((product) =>
          product.characteristics
            ?.filter((char) => char.property_id === 11912325)
            .map((char) => char.title)
            .filter(Boolean)
        )
        .filter(Boolean)
    ),
  ];

  // Handle theme filter change
  const handleThemeChange = (theme) => {
    setSelectedThemes((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(theme)) {
        newSet.delete(theme);
      } else {
        newSet.add(theme);
      }
      return newSet;
    });
  };

  // Extract unique genres from products
  const allGenres = [
    ...new Set(
      allProducts
        .flatMap((product) =>
          product.characteristics
            ?.filter((char) => char.property_id === 12019263)
            .map((char) => char.title)
        )
        .filter(Boolean)
    ),
  ];

  // Handle genre filter change
  const handleGenreChange = (genre) => {
    setSelectedGenres((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(genre)) {
        newSet.delete(genre);
      } else {
        newSet.add(genre);
      }
      return newSet;
    });
  };

  // Extract unique authors from products
  const allAuthors = [
    ...new Set(
      allProducts
        .flatMap((product) =>
          product.characteristics
            ?.filter((char) => char.property_id === 12057361)
            .map((char) => char.title)
            .filter(Boolean)
        )
        .filter(Boolean)
    ),
  ];

  // Handle author filter change
  const handleAuthorChange = (author) => {
    setSelectedAuthors((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(author)) {
        newSet.delete(author);
      } else {
        newSet.add(author);
      }
      return newSet;
    });
  };

  // Extract unique languages from products
  const allLanguages = [
    ...new Set(
      allProducts
        .flatMap((product) =>
          product.characteristics
            ?.filter((char) => char.property_id === 29707988)
            .map((char) => char.title)
            .filter(Boolean)
        )
        .filter(Boolean)
    ),
  ];

  // Handle language filter change
  const handleLanguageChange = (language) => {
    setSelectedLanguages((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(language)) {
        newSet.delete(language);
      } else {
        newSet.add(language);
      }
      return newSet;
    });
  };

  // Extract unique series from products
  const allSeries = [
    ...new Set(
      allProducts
        .flatMap((product) =>
          product.characteristics
            ?.filter((char) => char.property_id === 35706589)
            .map((char) => char.title)
        )
        .filter(Boolean)
    ),
  ];

  // Handle series filter change
  const handleSeriesChange = (series) => {
    setSelectedSeries((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(series)) {
        newSet.delete(series);
      } else {
        newSet.add(series);
      }
      return newSet;
    });
  };

  // Extract unique brands from products
  const allBrands = [
    ...new Set(
      allProducts
        .flatMap((product) =>
          product.characteristics
            ?.filter((char) => char.property_id === 12019265)
            .map((char) => char.title)
            .filter(Boolean)
        )
        .filter(Boolean)
    ),
  ];

  // Handle brand filter change
  const handleBrandChange = (brand) => {
    setSelectedBrands((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(brand)) {
        newSet.delete(brand);
      } else {
        newSet.add(brand);
      }
      return newSet;
    });
  };

  // Extract unique page counts from products and sort numerically
  const allPageCounts = [
    ...new Set(
      allProducts
        .flatMap((product) =>
          product.characteristics
            ?.filter((char) => char.property_id === 22372871)
            .map((char) => char.title)
            .filter(Boolean)
        )
        .filter(Boolean)
    ),
  ].sort((a, b) => parseInt(a) - parseInt(b));

  // Handle page count filter change
  const handlePageCountChange = (count) => {
    setSelectedPageCounts((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(count)) {
        newSet.delete(count);
      } else {
        newSet.add(count);
      }
      return newSet;
    });
  };

  // Apply all filters to the product list
  const getFilteredProducts = () => {
    return products.filter((product) => {
      const variant = product.variants?.[0];
      const price = parseFloat(variant?.price || 0);

      const isInStock =
        !showOnlyAvailable ||
        (product.available && variant && variant.quantity > 0);
      const isInRange = price >= sliderValues[0] && price <= sliderValues[1];

      const genre =
        product.properties?.find((p) => p.permalink === 'zhanr')?.title ||
        product.characteristics?.find((c) => c.property_id === 12019263)?.title;
      const matchesGenre =
        selectedGenres.size === 0 || selectedGenres.has(genre);

      const author =
        product.properties?.find((p) => p.permalink === 'avtor')?.title ||
        product.characteristics?.find((c) => c.property_id === 12057361)?.title;
      const matchesAuthor =
        selectedAuthors.size === 0 || selectedAuthors.has(author);

      const language =
        product.properties?.find((p) => p.permalink === 'yazik')?.title ||
        product.characteristics?.find((c) => c.property_id === 29707988)?.title;
      const matchesLanguage =
        selectedLanguages.size === 0 || selectedLanguages.has(language);

      const series =
        product.properties?.find((p) => p.permalink === 'seriya')?.title ||
        product.characteristics?.find((c) => c.property_id === 35706589)?.title;
      const matchesSeries =
        selectedSeries.size === 0 || selectedSeries.has(series);

      const brand =
        product.properties?.find((p) => p.permalink === 'izdatelstvo')?.title ||
        product.characteristics?.find((c) => c.property_id === 12019265)?.title;
      const matchesBrand =
        selectedBrands.size === 0 || selectedBrands.has(brand);

      const pageCount =
        product.properties?.find((p) => p.permalink === 'kol_vo_stranic')
          ?.title ||
        product.characteristics?.find((c) => c.property_id === 22372871)?.title;
      const matchesPageCount =
        selectedPageCounts.size === 0 || selectedPageCounts.has(pageCount);

      const theme =
        product.properties?.find((p) => p.permalink === 'tema')?.title ||
        product.characteristics?.find((c) => c.property_id === 11912325)?.title;
      const matchesTheme =
        selectedThemes.size === 0 || selectedThemes.has(theme);

      return (
        isInStock &&
        isInRange &&
        matchesGenre &&
        matchesAuthor &&
        matchesLanguage &&
        matchesSeries &&
        matchesBrand &&
        matchesPageCount &&
        matchesTheme
      );
    });
  };

  // Sort filtered products based on sortOption
  const sortedAndFilteredProducts = useMemo(() => {
    const filtered = getFilteredProducts();

    switch (sortOption) {
      case 'price-low-high':
        return [...filtered].sort((a, b) => {
          const priceA = parseFloat(a.variants?.[0]?.price || 0);
          const priceB = parseFloat(b.variants?.[0]?.price || 0);
          return priceA - priceB;
        });
      case 'price-high-low':
        return [...filtered].sort((a, b) => {
          const priceA = parseFloat(a.variants?.[0]?.price || 0);
          const priceB = parseFloat(b.variants?.[0]?.price || 0);
          return priceB - priceA;
        });
      case 'discount':
        return [...filtered].sort((a, b) => {
          const variantA = a.variants?.[0] || {};
          const variantB = b.variants?.[0] || {};
          const oldPriceA = parseFloat(variantA.old_price || 0);
          const newPriceA = parseFloat(variantA.price || 0);
          const oldPriceB = parseFloat(variantB.old_price || 0);
          const newPriceB = parseFloat(variantB.price || 0);

          const discountA =
            oldPriceA > newPriceA && oldPriceA > 0
              ? ((oldPriceA - newPriceA) / oldPriceA) * 100
              : 0;
          const discountB =
            oldPriceB > newPriceB && oldPriceB > 0
              ? ((oldPriceB - newPriceB) / oldPriceB) * 100
              : 0;

          return discountB - discountA; // Higher discount first
        });
      case 'newest':
        // Assuming products have a 'created_at' field or similar
        return [...filtered].sort((a, b) => {
          // Replace with actual date field if available
          const dateA = new Date(a.created_at || 0);
          const dateB = new Date(b.created_at || 0);
          return dateB - dateA; // Newest first
        });
      case 'popular':
        // Assuming products have a 'popularity' field or similar
        return [...filtered].sort((a, b) => {
          // Replace with actual popularity field if available
          const popA = a.popularity || a.views_count || 0;
          const popB = b.popularity || b.views_count || 0;
          return popB - popA; // Most popular first
        });
      default:
        return filtered;
    }
  }, [
    products,
    showOnlyAvailable,
    sliderValues,
    selectedGenres,
    selectedAuthors,
    selectedLanguages,
    selectedSeries,
    selectedBrands,
    selectedPageCounts,
    selectedThemes,
    sortOption,
  ]);

  // Load liked products from localStorage on mount
  useEffect(() => {
    const liked = safeParse('likedProducts', []);
    const likedMap = {};
    liked.forEach((p) => (likedMap[p.id] = true));
    setLikedProductIds(likedMap);
  }, []);

  // Load viewed products from localStorage on mount
  useEffect(() => {
    const viewed = safeParse('viewedProducts', []);
    setViewedProducts(viewed);
  }, []);

  // Handle slide change for viewed products swiper
  const handleViewedSlideChange = (swiper) => {
    setIsViewedBeginning(swiper.isBeginning);
    setIsViewedEnd(swiper.isEnd);
  };

  // Close the favorites limit modal
  const closeLimitModal = () => {
    setIsFavoritesLimitOpen(false);
  };

  // Open the quick view modal
  const openModal = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  // Close the quick view modal
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  // Handle swiper initialization for quick view modal
  const onSwiperInit = (swiper) => {
    swiperRef.current = swiper;
    setIsFirstSlide(swiper.isBeginning);
    setIsLastSlide(swiper.isEnd);
  };

  // Handle slide change for quick view modal swiper
  const onSlideChange = (swiper) => {
    setIsFirstSlide(swiper.isBeginning);
    setIsLastSlide(swiper.isEnd);
  };

  // Handle quantity change within the quick view modal
  const handleModalQuantityChangeInModal = (delta) => {
    if (!selectedProduct) return;
    const productId = selectedProduct.id;
    const variant = selectedProduct.variants?.[0];
    if (!variant || !selectedProduct.available || variant.quantity <= 0) return;

    const currentQty = cartQuantities[productId] || 0;
    const newQty = Math.max(0, currentQty + delta);

    if (newQty === 0) {
      handleRemoveFromCart(productId);
      updateCartAndNotify(selectedProduct, -currentQty);
      return;
    }

    // Update quantities in state and localStorage via updateCartAndNotify
    const cart = safeParse('cartProducts');
    const productIndex = cart.findIndex((item) => item.id === productId);
    if (productIndex > -1) {
      cart[productIndex].quantity = newQty;
    } else {
      cart.push({ ...selectedProduct, quantity: newQty });
    }
    localStorage.setItem('cartProducts', JSON.stringify(cart));
    setCartQuantities((prev) => ({ ...prev, [productId]: newQty }));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  // Handle opening the preorder modal
  const handleOpenPreorder = (product) => {
    setPreorderProduct(product);
    setIsPreorderOpen(true);
  };

  // Handle closing the preorder modal
  const handleCloseForm = () => {
    setIsPreorderOpen(false);
    setPreorderProduct(null);
  };

  // Handle reCAPTCHA response
  const handleRecaptchaChange = (token) => {
    console.log('reCAPTCHA token:', token);
  };

  // Handle form submission (preorder)
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      'Müraciətiniz uğurla göndərildi. Ən qısa zamanda sizinlə əlaqə saxlayacağıq.'
    );
    handleCloseForm();
  };

  // Toggle like status for a product
  const handleLikeToggle = (product) => {
    const updated = { ...likedProductIds };
    let updatedList = safeParse('likedProducts', []);

    if (updated[product.id]) {
      delete updated[product.id];
      updatedList = updatedList.filter((p) => p.id !== product.id);
    } else {
      if (updatedList.length >= 20) {
        setIsFavoritesLimitOpen(true);
        return;
      }
      updated[product.id] = true;
      updatedList.push(product);
    }

    localStorage.setItem('likedProducts', JSON.stringify(updatedList));
    setLikedProductIds(updated);
    window.dispatchEvent(new Event('likedProductsUpdated'));
  };

  // Handle scroll to show/hide scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top of the page
  const scrollToTop = () => {
    scrollTop(0, true);
  };

  // --- MOBILE SPECIFIC FUNCTIONS ---
  const toggleMobModal = () => {
    setIsMobModalOpen(!isMobModalOpen);
  };

  const closeMobModal = () => {
    setIsMobModalOpen(false);
  };

  const toggleFilters = () => {
    setIsFiltersOpen(!isFiltersOpen);
  };

  const closeFilters = () => {
    setIsFiltersOpen(false);
  };

  // --- EFFECTS ---
  useEffect(() => {
    const handleResize = () => {
      const newWidth = window.innerWidth;
      setWindowWidth(newWidth);
      setIsDesktop(newWidth >= 768);

      // Close mobile modals on resize to desktop
      if (newWidth >= 768) {
        closeMobModal();
        closeFilters();
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const liked = safeParse('likedProducts', []);
    const likedMap = {};
    liked.forEach((p) => (likedMap[p.id] = true));
    setLikedProductIds(likedMap);
  }, []);

  useEffect(() => {
    const viewed = safeParse('viewedProducts', []);
    setViewedProducts(viewed);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isMobModalOpen &&
        !event.target.closest('.filters-modal') &&
        !event.target.closest('.open-filters-btn')
      ) {
        closeMobModal();
      }
      if (
        isFiltersOpen &&
        event.target.classList.contains('filters-backdrop')
      ) {
        closeFilters();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMobModalOpen, isFiltersOpen]);

  const [first, setFirst] = useState(0);
  const [rows, setRows] = useState(12);

  const onPageChange = (event) => {
    setFirst(event.first);
    setRows(event.rows);
  };

  // Loading state
  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
        <img
          src={alinino_logo}
          alt="alinino_logo"
          className="w-40 h-40 object-contain animate-spin-reverse"
        />
      </div>
    );
  }

  return (
    <>
      {/* Breadcrumb Navigation */}
      <div className="w-full p-1 bg-gray-100 mt-12 lg:mt-0">
        <div className="max-w-[1428px] mx-auto px-4 lg:px-16 py-2">
          <div className="flex text-[14px] text-[#666666] font-normal overflow-x-auto hide-scrollbar">
            <Link
              to="/"
              className="hover:text-[#f50809] transition-colors duration-300 flex-shrink-0"
            >
              Əsas
            </Link>
            <span className="mx-2 flex-shrink-0">/</span>
            {navigationStack.map((item, index) => (
              <span key={index} className="flex items-center flex-shrink-0">
                {index > 0 && <span className="mx-2 flex-shrink-0">/</span>}
                <span
                  className={`${
                    index === navigationStack.length - 1
                      ? 'text-[#000000]'
                      : 'hover:text-[#f50809] transition-colors duration-300 cursor-pointer'
                  } whitespace-nowrap`}
                >
                  {item.label}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
      
      {/* Page Title */}
      <div className="flex flex-row items-center gap-2 max-w-[1428px] mx-auto h-full px-4 sm:px-6 md:px-10 lg:px-[64px] mt-5">
        <h2 className="text-[30px]">Kataloq</h2>
        <span className="text-[20px] font-normal text-[#999999]">
          {sortedAndFilteredProducts.length} məhsul
        </span>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col justify-center lg:flex-row lg:items-start lg:justify-between gap-6 max-w-[1428px] mx-auto h-full px-4 sm:px-6 md:px-10 lg:px-[64px] mt-6 overflow-y-auto">
        {windowWidth < 1024 && (
          <div className="w-full lg:hidden flex flex-col gap-4 mb-4">
            <div className="relative w-full max-w-[970px] mx-auto">
              <Swiper
                onSwiper={(swiper) => {
                  viewedSwiperRef.current = swiper;
                  setIsViewedBeginning(swiper.isBeginning);
                  setIsViewedEnd(swiper.isEnd);
                }}
                onSlideChange={handleViewedSlideChange}
                modules={[Navigation]}
                loop={false}
                navigation={{
                  nextEl: '.viewed-swiper-button-next-custom',
                  prevEl: '.viewed-swiper-button-prev-custom',
                }}
                className="myViewedSwiper"
                breakpoints={{
                  0: { slidesPerView: 1, spaceBetween: 0 },
                  640: { slidesPerView: 2, spaceBetween: 4 },
                  768: { slidesPerView: 3, spaceBetween: 8 },
                  1024: { slidesPerView: 4, spaceBetween: 10 },
                  1280: { slidesPerView: 4, spaceBetween: 12 },
                }}
              >
                {categories
                  .filter((cat, index) => index >= 1 && index <= 5)
                  .map((cat) => {
                    const imageData = image.find(
                      (item) => item.label === cat.category
                    );
                    return (
                      <SwiperSlide key={`category-${cat.id}`}>
                        <div
                          className="group flex flex-row items-center gap-2 border border-[#dddddd] hover:border-[#f50809] rounded-md p-2 cursor-pointer transition-colors duration-300 w-full "
                          onClick={() => handleCategoryClick(cat)}
                        >
                          {imageData ? (
                            <img
                              src={imageData.img}
                              alt={imageData.label}
                              className="w-[60px] h-[68px] object-contain flex-shrink-0"
                            />
                          ) : (
                            <div className="w-[60px] h-[68px] flex items-center justify-center bg-gray-100 rounded flex-shrink-0">
                              <span className="text-xs text-gray-500">
                                No Image
                              </span>
                            </div>
                          )}
                          <div className="flex flex-col justify-center flex-grow min-w-0">
                            <p className="text-[14px] text-[#000000] transition-colors duration-300 group-hover:text-[#f50809] whitespace-wrap">
                              {cat.category}
                            </p>
                            <span className="text-[12px] text-[#999999]">
                              {
                                allProducts.filter(
                                  (product) => product.category_id === cat.id
                                ).length
                              }{' '}
                              məhsul
                            </span>
                          </div>
                        </div>
                      </SwiperSlide>
                    );
                  })}
              </Swiper>
              <button
                onClick={() => viewedSwiperRef.current?.slidePrev()}
                className={`viewed-swiper-button-prev-custom absolute top-1/2 -left-3 sm:-left-4 md:-left-5 lg:-left-6 -translate-y-1/2 z-20 p-2 bg-white rounded-full cursor-pointer shadow-lg ${
                  isViewedBeginning
                    ? 'opacity-0 pointer-events-none'
                    : 'opacity-100'
                } hidden sm:flex`}
              >
                <GoArrowLeft className="text-3xl" />
              </button>
              <button
                onClick={() => viewedSwiperRef.current?.slideNext()}
                className={`viewed-swiper-button-next-custom absolute top-1/2 -right-3 sm:-right-4 md:-right-5 lg:-right-6 -translate-y-1/2 z-20 p-2 bg-white rounded-full cursor-pointer shadow-lg ${
                  isViewedEnd ? 'opacity-0 pointer-events-none' : 'opacity-100'
                } hidden sm:flex`}
              >
                <GoArrowRight className="text-3xl" />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="border border-[#dddddd] rounded-md py-1.5 text-[14px] outline-none focus:ring-1 focus:ring-[#005bff]"
              >
                <option value="">Çeşidləmə</option>
                <option value="popular">Populyar</option>
                <option value="newest">Yeniliklər</option>
                <option value="price-low-high">Öncə aşağı qiymət</option>
                <option value="price-high-low">Öncə yüksək qiymət</option>
                <option value="discount">Endirim məbləği ilə</option>
              </select>
              <button
                onClick={toggleFilters}
                className="flex items-center gap-2 text-[14px] font-medium bg-[#005bff] text-[#ffffff] px-3 py-1.5 rounded-md"
              >
                <FiFilter className="text-[22px] text-[#ffffff] " /> Məhsul
                filtri
              </button>
            </div>
            {isMobModalOpen && (
              <div
                className="fixed inset-0 z-40 bg-black bg-opacity-50 flex justify-center items-start pt-20"
                onClick={closeMobModal}
              >
                <div
                  className="bg-white w-[90%] max-w-md rounded-lg shadow-xl p-4"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-[18px] font-semibold">Çeşidləmə</h3>
                    <button onClick={closeMobModal}>
                      <FaTimes />
                    </button>
                  </div>
                  <ul className="space-y-2">
                    <li>
                      <button className="w-full text-left p-2 hover:bg-gray-100 rounded">
                        Populyar
                      </button>
                    </li>
                    <li>
                      <button className="w-full text-left p-2 hover:bg-gray-100 rounded">
                        Yeniliklər
                      </button>
                    </li>
                    <li>
                      <button className="w-full text-left p-2 hover:bg-gray-100 rounded">
                        Öncə aşağı qiymət
                      </button>
                    </li>
                    <li>
                      <button className="w-full text-left p-2 hover:bg-gray-100 rounded">
                        Öncə yüksək qiymət
                      </button>
                    </li>
                    <li>
                      <button className="w-full text-left p-2 hover:bg-gray-100 rounded">
                        Endirim məbləği ilə
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            )}
            {isFiltersOpen && (
              <div className="fixed inset-0 z-60 flex justify-end">
                <div
                  className="filters-backdrop absolute inset-0 bg-[#0a0a0a98] bg-opacity-50 transition-opacity duration-300"
                  onClick={closeFilters}
                ></div>
                <div
                  className={`relative h-full w-[310px] bg-white shadow-xl flex flex-col transition-transform duration-300 ease-in-out ${
                    isFiltersOpen ? 'translate-x-0' : 'translate-x-full'
                  }`}
                >
                  {/* Filter Header - Fixed */}
                  <div className="w-full h-[50px] flex-shrink-0 flex flex-row items-center justify-between bg-[#f3f4f6] px-4">
                    <h2 className="text-[14px] text-[#000000] font-bold">
                      Məhsul filtri
                    </h2>
                    <button
                      onClick={closeFilters}
                      className="text-[#000000] hover:text-[#f50809] transition-colors duration-200"
                    >
                      <FaTimes className="text-[18px]" />
                    </button>
                  </div>
                  {/* Filter Content - Scrollable */}
                  <div className="flex-1 overflow-y-auto pb-[60px] pt-4">
                    <div className="flex flex-col gap-4 px-4">
                      {/* Mövcud olan məhsullar */}
                      <div className="flex flex-row items-center gap-2 px-4">
                        <span className="text-[16px] text-[#000000] font-bold">
                          Mövcud olan məhsullar
                        </span>
                        <label
                          htmlFor="availableFilter"
                          className="inline-flex items-center cursor-pointer text-[#005bff]"
                        >
                          <span className="relative">
                            <input
                              id="availableFilter"
                              type="checkbox"
                              className="hidden peer"
                              checked={showOnlyAvailable}
                              onChange={() =>
                                setShowOnlyAvailable((prev) => !prev)
                              }
                            />
                            <div className="w-10 h-5 bg-[#f7f8fa] rounded-full transition-colors duration-300"></div>
                            <div className="absolute inset-y-0 left-0 w-4 h-4 m-0.5 bg-[#dddddd] peer-checked:bg-[#005bff] rounded-full shadow transition-transform duration-300 transform peer-checked:translate-x-4"></div>
                          </span>
                        </label>
                      </div>
                      {/* Qiymət */}
                      <div className="px-4">
                        <span className="text-[16px] text-[#000000] font-bold">
                          Qiymət, AZN
                        </span>
                        <div className="flex flex-row items-center justify-between my-2">
                          <div className="flex items-center gap-1 w-[110px] h-[40px] border border-[#dddddd] rounded-md p-2">
                            <span className="text-[12px] text-[#9c9fb3]">
                              dən |
                            </span>
                            <span className="text-[12px] text-[#000000]">
                              {sliderValues[0].toFixed(0)}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 w-[110px] h-[40px] border border-[#dddddd] rounded-md p-2">
                            <span className="text-[14px] text-[#9c9fb3]">
                              dək |
                            </span>
                            <span className="text-[12px] text-[#000000]">
                              {sliderValues[1].toFixed(0)}
                            </span>
                          </div>
                        </div>
                        <Slider
                          range
                          min={0}
                          max={priceRange[1]}
                          step={0.01}
                          value={sliderValues}
                          onChange={handleSliderChange}
                          onChangeComplete={handleSliderChangeComplete}
                          tooltip={{ open: false }}
                          trackStyle={[
                            { backgroundColor: '#005bff', height: 4 },
                          ]}
                        />
                      </div>
                      {/* Mövzu */}
                      <div className="flex flex-col">
                        <div
                          className="flex flex-row items-center justify-between bg-[#f7f8fa] px-4 py-2 rounded-md cursor-pointer"
                          onClick={() => setIsThemeOpen(!isThemeOpen)}
                        >
                          <span className="text-[16px] text-[#000000] font-bold">
                            Mövzu
                          </span>
                          {isThemeOpen ? (
                            <FaChevronDown className="text-[16px] text-[#000000]" />
                          ) : (
                            <FaChevronRight className="text-[16px] text-[#000000]" />
                          )}
                        </div>
                        {isThemeOpen && (
                          <div className="mt-2 px-4 flex flex-col gap-2 max-h-40 overflow-y-auto custom-scrollbar">
                            {allThemes.length > 0 ? (
                              allThemes.map((theme) => (
                                <label
                                  key={theme}
                                  className="flex items-center gap-2 cursor-pointer text-[14px]"
                                >
                                  <input
                                    type="checkbox"
                                    checked={selectedThemes.has(theme)}
                                    onChange={() => handleThemeChange(theme)}
                                    className="text-[#005bff] rounded"
                                  />
                                  <span>{theme}</span>
                                </label>
                              ))
                            ) : (
                              <span className="text-[14px] text-[#999999]">
                                Mövzu tapılmadı
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                      {/* Janr */}
                      <div className="flex flex-col">
                        <div
                          className="flex flex-row items-center justify-between bg-[#f7f8fa] px-4 py-2 rounded-md cursor-pointer"
                          onClick={() => setIsGenreOpen(!isGenreOpen)}
                        >
                          <span className="text-[16px] text-[#000000] font-bold">
                            Janr
                          </span>
                          {isGenreOpen ? <FaChevronDown /> : <FaChevronRight />}
                        </div>
                        {isGenreOpen && (
                          <div className="mt-2 px-4 flex flex-col gap-2 max-h-40 overflow-y-auto custom-scrollbar">
                            {allGenres.length > 0 ? (
                              allGenres.map((genre) => (
                                <label
                                  key={genre}
                                  className="flex items-center gap-2 cursor-pointer text-[14px]"
                                >
                                  <input
                                    type="checkbox"
                                    checked={selectedGenres.has(genre)}
                                    onChange={() => handleGenreChange(genre)}
                                    className="text-[#005bff] rounded"
                                  />
                                  <span>{genre}</span>
                                </label>
                              ))
                            ) : (
                              <span className="text-[14px] text-[#999999]">
                                Janr tapılmadı
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                      {/* Müəllif */}
                      <div className="flex flex-col">
                        <div
                          className="flex flex-row items-center justify-between bg-[#f7f8fa] px-4 py-2 rounded-md cursor-pointer"
                          onClick={() => setIsAuthorOpen(!isAuthorOpen)}
                        >
                          <span className="text-[16px] text-[#000000] font-bold">
                            Müəllif
                          </span>
                          {isAuthorOpen ? (
                            <FaChevronDown />
                          ) : (
                            <FaChevronRight />
                          )}
                        </div>
                        {isAuthorOpen && (
                          <div className="mt-2 px-4 flex flex-col gap-2 max-h-40 overflow-y-auto custom-scrollbar">
                            {allAuthors.length > 0 ? (
                              allAuthors.map((author) => (
                                <label
                                  key={author}
                                  className="flex items-center gap-2 cursor-pointer text-[14px]"
                                >
                                  <input
                                    type="checkbox"
                                    checked={selectedAuthors.has(author)}
                                    onChange={() => handleAuthorChange(author)}
                                    className="text-[#005bff] rounded"
                                  />
                                  <span>{author}</span>
                                </label>
                              ))
                            ) : (
                              <span className="text-[14px] text-[#999999]">
                                Müəllif tapılmadı
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                      {/* Dil */}
                      <div className="flex flex-col">
                        <div
                          className="flex flex-row items-center justify-between bg-[#f7f8fa] px-4 py-2 rounded-md cursor-pointer"
                          onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                        >
                          <span className="text-[16px] text-[#000000] font-bold">
                            Dil
                          </span>
                          {isLanguageOpen ? (
                            <FaChevronDown />
                          ) : (
                            <FaChevronRight />
                          )}
                        </div>
                        {isLanguageOpen && (
                          <div className="mt-2 px-4 flex flex-col gap-2 max-h-40 overflow-y-auto custom-scrollbar">
                            {allLanguages.length > 0 ? (
                              allLanguages.map((language) => (
                                <label
                                  key={language}
                                  className="flex items-center gap-2 cursor-pointer text-[14px]"
                                >
                                  <input
                                    type="checkbox"
                                    checked={selectedLanguages.has(language)}
                                    onChange={() =>
                                      handleLanguageChange(language)
                                    }
                                    className="text-[#005bff] rounded"
                                  />
                                  <span>{language}</span>
                                </label>
                              ))
                            ) : (
                              <span className="text-[14px] text-[#999999]">
                                Dil tapılmadı
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                      {/* Seriya */}
                      <div className="flex flex-col">
                        <div
                          className="flex flex-row items-center justify-between bg-[#f7f8fa] px-4 py-2 rounded-md cursor-pointer"
                          onClick={() => setIsSeriesOpen(!isSeriesOpen)}
                        >
                          <span className="text-[16px] text-[#000000] font-bold">
                            Seriya
                          </span>
                          {isSeriesOpen ? (
                            <FaChevronDown />
                          ) : (
                            <FaChevronRight />
                          )}
                        </div>
                        {isSeriesOpen && (
                          <div className="mt-2 px-4 flex flex-col gap-2 max-h-40 overflow-y-auto custom-scrollbar">
                            {allSeries.length > 0 ? (
                              allSeries.map((series) => (
                                <label
                                  key={series}
                                  className="flex items-center gap-2 cursor-pointer text-[14px]"
                                >
                                  <input
                                    type="checkbox"
                                    checked={selectedSeries.has(series)}
                                    onChange={() => handleSeriesChange(series)}
                                    className="text-[#005bff] rounded"
                                  />
                                  <span>{series}</span>
                                </label>
                              ))
                            ) : (
                              <span className="text-[14px] text-[#999999]">
                                Seriya tapılmadı
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                      {/* Brend */}
                      <div className="flex flex-col">
                        <div
                          className="flex flex-row items-center justify-between bg-[#f7f8fa] px-4 py-2 rounded-md cursor-pointer"
                          onClick={() => setIsBrandOpen(!isBrandOpen)}
                        >
                          <span className="text-[16px] text-[#000000] font-bold">
                            Brend
                          </span>
                          {isBrandOpen ? <FaChevronDown /> : <FaChevronRight />}
                        </div>
                        {isBrandOpen && (
                          <div className="mt-2 px-4 flex flex-col gap-2 max-h-40 overflow-y-auto custom-scrollbar">
                            {allBrands.length > 0 ? (
                              allBrands.map((brand) => (
                                <label
                                  key={brand}
                                  className="flex items-center gap-2 cursor-pointer text-[14px]"
                                >
                                  <input
                                    type="checkbox"
                                    checked={selectedBrands.has(brand)}
                                    onChange={() => handleBrandChange(brand)}
                                    className="text-[#005bff] rounded"
                                  />
                                  <span>{brand}</span>
                                </label>
                              ))
                            ) : (
                              <span className="text-[14px] text-[#999999]">
                                Brend tapılmadı
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                      {/* Səhifələrin sayı */}
                      <div className="flex flex-col">
                        <div
                          className="flex flex-row items-center justify-between bg-[#f7f8fa] px-4 py-2 rounded-md cursor-pointer"
                          onClick={() => setIsPageCountOpen(!isPageCountOpen)}
                        >
                          <span className="text-[16px] text-[#000000] font-bold">
                            Səhifələrin sayı
                          </span>
                          {isPageCountOpen ? (
                            <FaChevronDown />
                          ) : (
                            <FaChevronRight />
                          )}
                        </div>
                        {isPageCountOpen && (
                          <div className="mt-2 px-4 flex flex-col gap-2 max-h-40 overflow-y-auto custom-scrollbar">
                            {allPageCounts.length > 0 ? (
                              allPageCounts.map((count) => (
                                <label
                                  key={count}
                                  className="flex items-center gap-2 cursor-pointer text-[14px]"
                                >
                                  <input
                                    type="checkbox"
                                    checked={selectedPageCounts.has(count)}
                                    onChange={() =>
                                      handlePageCountChange(count)
                                    }
                                    className="text-[#005bff] rounded"
                                  />
                                  <span>{count}</span>
                                </label>
                              ))
                            ) : (
                              <span className="text-[14px] text-[#999999]">
                                Səhifə sayı tapılmadı
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  {/* Filter Footer - Fixed */}
                  <div className="w-full h-[60px] flex-shrink-0 flex flex-row items-center bg-[#f3f4f6] px-4">
                    <button
                      onClick={closeFilters}
                      className="w-full h-auto bg-[#005bff] text-[12px] text-[#ffffff] py-2 rounded-md hover:bg-[#0044cc] transition-colors duration-200"
                    >
                      Tapıldı {sortedAndFilteredProducts.length} məhsul
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
        <div className="min-w-[230px] max-w-[300px] hidden lg:block flex-shrink-0 overflow-y-auto">
          <div className="flex flex-col justify-center text-[14px] lg:text-[16px] text-[#000000] font-medium">
            {navigationStack.map((item, index) => (
              <button
                key={index}
                className={`flex items-center w-full text-left py-1 px-4 rounded-md transition-all duration-200 group ${
                  index === navigationStack.length - 1
                    ? 'font-bold text-[#000000] bg-[#f7f8fa] pointer-events-none'
                    : 'text-[#000000] hover:text-[#f50809] hover:bg-[#f7f8fa] cursor-pointer'
                }`}
                onClick={() => {
                  if (index < navigationStack.length - 1) {
                    setNavigationStack((prev) => prev.slice(0, index + 1));
                    if (index === 0) {
                      setProducts(allProducts);
                    } else if (index === 1) {
                      const mainCatId = navigationStack[1].id;
                      if (mainCatId) {
                        handleCategoryClick({
                          id: mainCatId,
                          category: navigationStack[1].label,
                        });
                      } else {
                        const cat = categories.find(
                          (c) => c.category === navigationStack[1].label
                        );
                        if (cat) {
                          handleCategoryClick(cat);
                        } else {
                          setProducts(allProducts);
                        }
                      }
                    } else if (index === 2) {
                      const subCat = navigationStack[2].label;
                      setProducts(
                        allProducts.filter(
                          (p) =>
                            p.category_hierarchy?.[1] === subCat ||
                            p.properties?.some((prop) => prop.title === subCat)
                        )
                      );
                    } else if (index === 3) {
                      const subSubCat = navigationStack[3].label;
                      setProducts(
                        allProducts.filter(
                          (p) =>
                            p.category_hierarchy?.[2] === subSubCat ||
                            p.properties?.some(
                              (prop) => prop.title === subSubCat
                            )
                        )
                      );
                    }
                  }
                }}
                disabled={index === navigationStack.length - 1}
              >
                {index !== navigationStack.length - 1 && (
                  <FaChevronLeft className="text-[#000000] mr-1 text-[14px] xl:text-[16px] transition-colors duration-200 group-hover:text-[#f50809]" />
                )}
                <span>{item.label}</span>
              </button>
            ))}
          </div>
          <ul className="text-[14px] xl:text-[16px] text-[#000000] mx-4 mt-1">
            {currentLevel.type === 'root' && (
              <>
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <button
                      onClick={() => handleCategoryClick(cat)}
                      className="flex items-center w-full text-left py-1 px-4 rounded-md text-[#000000] hover:text-[#f50809] hover:bg-[#f7f8fa] transition-colors duration-200"
                    >
                      {cat.category}
                    </button>
                  </li>
                ))}
              </>
            )}
            {currentLevel.type === 'main' &&
              getMainLevelSubcategories().map((subcat) => (
                <li key={subcat}>
                  <button
                    onClick={() => handleSubCategoryClick(subcat)}
                    className="flex items-center w-full text-left py-1 px-4 rounded-md text-[#000000] hover:text-[#f50809] hover:bg-[#f7f8fa] transition-colors duration-200"
                  >
                    {subcat}
                  </button>
                </li>
              ))}
            {currentLevel.type === 'sub' &&
              getSubLevelSubcategories().map((subsub) => (
                <li key={subsub}>
                  <button
                    onClick={() => handleSubSubCategoryClick(subsub)}
                    className="flex items-center w-full text-left py-1 px-4 rounded-md text-[#000000] hover:text-[#f50809] hover:bg-[#f7f8fa] transition-colors duration-200"
                  >
                    {subsub}
                  </button>
                </li>
              ))}
          </ul>
          <div className="flex flex-row items-center gap-2 mt-4 mx-4 px-4">
            <span className="text-[14px] xl:text-[16px] text-[#000000] font-bold">
              Mövcud olan məhsullar
            </span>
            <label
              htmlFor="availableFilter"
              className="inline-flex items-center cursor-pointer text-[#005bff]"
            >
              <span className="relative">
                <input
                  id="availableFilter"
                  type="checkbox"
                  className="hidden peer"
                  checked={showOnlyAvailable}
                  onChange={() => setShowOnlyAvailable((prev) => !prev)}
                />
                <div className="w-10 h-5 bg-[#f7f8fa] rounded-full transition-colors duration-300"></div>
                <div className="absolute inset-y-0 left-0 w-4 h-4 m-0.5 bg-[#dddddd] peer-checked:bg-[#005bff] rounded-full shadow transition-transform duration-300 transform peer-checked:translate-x-4"></div>
              </span>
            </label>
          </div>
          <div className="mx-4 mt-4 px-4">
            <span className="text-[14px] xl:text-[16px] text-[#000000] font-bold">
              Qiymət, AZN
            </span>
            <div className="flex flex-row items-center gap-4 my-4">
              <div className="flex items-center gap-1 w-[90px] xl:w-[110px] h-[35px] xl:h-[40px] border border-[#dddddd] rounded-md p-2">
                <span className="text-[10px] xl:text-[12px] text-[#9c9fb3]">
                  dən |
                </span>
                <span className="text-[10px] xl:text-[12px] text-[#000000]">
                  {sliderValues[0].toFixed(0)}
                </span>
              </div>
              <div className="flex items-center gap-1 w-[90px] xl:w-[110px] h-[35px] xl:h-[40px] border border-[#dddddd] rounded-md p-2">
                <span className="text-[12px] xl:text-[14px] text-[#9c9fb3]">
                  dək |
                </span>
                <span className="text-[10px] xl:text-[12px] text-[#000000]">
                  {sliderValues[1].toFixed(0)}
                </span>
              </div>
            </div>
            <Slider
              range
              min={0}
              max={priceRange[1]}
              step={0.01}
              value={sliderValues}
              onChange={handleSliderChange}
              onChangeComplete={handleSliderChangeComplete}
              tooltip={{ open: false }}
              trackStyle={[{ backgroundColor: '#005bff', height: 4 }]}
            />
          </div>
          <div
            className="flex flex-row items-center justify-between bg-[#f7f8fa] mx-4 mt-4 px-4 py-2 rounded-md cursor-pointer"
            onClick={() => setIsThemeOpen(!isThemeOpen)}
          >
            <span className="text-[14px] xl:text-[16px] text-[#000000] font-bold">
              Mövzu
            </span>
            {isThemeOpen ? (
              <FaChevronDown className="text-[14px] xl:text-[16px] text-[#000000]" />
            ) : (
              <FaChevronRight className="text-[14px] xl:text-[16px] text-[#000000]" />
            )}
          </div>
          {isThemeOpen && (
            <div className="mx-4 mt-2 px-4 flex flex-col gap-2 max-h-40 overflow-y-auto custom-scrollbar">
              {allThemes.length > 0 ? (
                allThemes.map((theme) => (
                  <label
                    key={theme}
                    className="flex items-center gap-2 cursor-pointer text-[12px] xl:text-[14px]"
                  >
                    <input
                      type="checkbox"
                      checked={selectedThemes.has(theme)}
                      onChange={() => handleThemeChange(theme)}
                      className="text-[#005bff] rounded"
                    />
                    <span>{theme}</span>
                  </label>
                ))
              ) : (
                <span className="text-[12px] xl:text-[14px] text-[#999999]">
                  Mövzu tapılmadı
                </span>
              )}
            </div>
          )}
          <div
            className="flex flex-row items-center justify-between bg-[#f7f8fa] mx-4 mt-4 px-4 py-2 rounded-md cursor-pointer"
            onClick={() => setIsGenreOpen(!isGenreOpen)}
          >
            <span className="text-[14px] xl:text-[16px] text-[#000000] font-bold">
              Janr
            </span>
            {isGenreOpen ? (
              <FaChevronDown className="text-[14px] xl:text-[16px]" />
            ) : (
              <FaChevronRight className="text-[14px] xl:text-[16px]" />
            )}
          </div>
          {isGenreOpen && (
            <div className="mx-4 mt-2 px-4 flex flex-col gap-2 max-h-40 overflow-y-auto custom-scrollbar">
              {allGenres.length > 0 ? (
                allGenres.map((genre) => (
                  <label
                    key={genre}
                    className="flex items-center gap-2 cursor-pointer text-[12px] xl:text-[14px]"
                  >
                    <input
                      type="checkbox"
                      checked={selectedGenres.has(genre)}
                      onChange={() => handleGenreChange(genre)}
                      className="text-[#005bff] rounded"
                    />
                    <span>{genre}</span>
                  </label>
                ))
              ) : (
                <span className="text-[12px] xl:text-[14px] text-[#999999]">
                  Janr tapılmadı
                </span>
              )}
            </div>
          )}
          <div
            className="flex flex-row items-center justify-between bg-[#f7f8fa] mx-4 mt-4 px-4 py-2 rounded-md cursor-pointer"
            onClick={() => setIsAuthorOpen(!isAuthorOpen)}
          >
            <span className="text-[14px] xl:text-[16px] text-[#000000] font-bold">
              Müəllif
            </span>
            {isAuthorOpen ? (
              <FaChevronDown className="text-[14px] xl:text-[16px]" />
            ) : (
              <FaChevronRight className="text-[14px] xl:text-[16px]" />
            )}
          </div>
          {isAuthorOpen && (
            <div className="mx-4 mt-2 px-4 flex flex-col gap-2 max-h-40 overflow-y-auto custom-scrollbar">
              {allAuthors.length > 0 ? (
                allAuthors.map((author) => (
                  <label
                    key={author}
                    className="flex items-center gap-2 cursor-pointer text-[12px] xl:text-[14px]"
                  >
                    <input
                      type="checkbox"
                      checked={selectedAuthors.has(author)}
                      onChange={() => handleAuthorChange(author)}
                      className="text-[#005bff] rounded"
                    />
                    <span>{author}</span>
                  </label>
                ))
              ) : (
                <span className="text-[12px] xl:text-[14px] text-[#999999]">
                  Müəllif tapılmadı
                </span>
              )}
            </div>
          )}
          <div
            className="flex flex-row items-center justify-between bg-[#f7f8fa] mx-4 mt-4 px-4 py-2 rounded-md cursor-pointer"
            onClick={() => setIsLanguageOpen(!isLanguageOpen)}
          >
            <span className="text-[14px] xl:text-[16px] text-[#000000] font-bold">
              Dil
            </span>
            {isLanguageOpen ? (
              <FaChevronDown className="text-[14px] xl:text-[16px]" />
            ) : (
              <FaChevronRight className="text-[14px] xl:text-[16px]" />
            )}
          </div>
          {isLanguageOpen && (
            <div className="mx-4 mt-2 px-4 flex flex-col gap-2 max-h-40 overflow-y-auto custom-scrollbar">
              {allLanguages.length > 0 ? (
                allLanguages.map((language) => (
                  <label
                    key={language}
                    className="flex items-center gap-2 cursor-pointer text-[12px] xl:text-[14px]"
                  >
                    <input
                      type="checkbox"
                      checked={selectedLanguages.has(language)}
                      onChange={() => handleLanguageChange(language)}
                      className="text-[#005bff] rounded"
                    />
                    <span>{language}</span>
                  </label>
                ))
              ) : (
                <span className="text-[12px] xl:text-[14px] text-[#999999]">
                  Dil tapılmadı
                </span>
              )}
            </div>
          )}
          <div
            className="flex flex-row items-center justify-between bg-[#f7f8fa] mx-4 mt-4 px-4 py-2 rounded-md cursor-pointer"
            onClick={() => setIsSeriesOpen(!isSeriesOpen)}
          >
            <span className="text-[14px] xl:text-[16px] text-[#000000] font-bold">
              Seriya
            </span>
            {isSeriesOpen ? (
              <FaChevronDown className="text-[14px] xl:text-[16px]" />
            ) : (
              <FaChevronRight className="text-[14px] xl:text-[16px]" />
            )}
          </div>
          {isSeriesOpen && (
            <div className="mx-4 mt-2 px-4 flex flex-col gap-2 max-h-40 overflow-y-auto custom-scrollbar">
              {allSeries.length > 0 ? (
                allSeries.map((series) => (
                  <label
                    key={series}
                    className="flex items-center gap-2 cursor-pointer text-[12px] xl:text-[14px]"
                  >
                    <input
                      type="checkbox"
                      checked={selectedSeries.has(series)}
                      onChange={() => handleSeriesChange(series)}
                      className="text-[#005bff] rounded"
                    />
                    <span>{series}</span>
                  </label>
                ))
              ) : (
                <span className="text-[12px] xl:text-[14px] text-[#999999]">
                  Seriya tapılmadı
                </span>
              )}
            </div>
          )}
          <div
            className="flex flex-row items-center justify-between bg-[#f7f8fa] mx-4 mt-4 px-4 py-2 rounded-md cursor-pointer"
            onClick={() => setIsBrandOpen(!isBrandOpen)}
          >
            <span className="text-[14px] xl:text-[16px] text-[#000000] font-bold">
              Brend
            </span>
            {isBrandOpen ? (
              <FaChevronDown className="text-[14px] xl:text-[16px]" />
            ) : (
              <FaChevronRight className="text-[14px] xl:text-[16px]" />
            )}
          </div>
          {isBrandOpen && (
            <div className="mx-4 mt-2 px-4 flex flex-col gap-2 max-h-40 overflow-y-auto custom-scrollbar">
              {allBrands.length > 0 ? (
                allBrands.map((brand) => (
                  <label
                    key={brand}
                    className="flex items-center gap-2 cursor-pointer text-[12px] xl:text-[14px]"
                  >
                    <input
                      type="checkbox"
                      checked={selectedBrands.has(brand)}
                      onChange={() => handleBrandChange(brand)}
                      className="text-[#005bff] rounded"
                    />
                    <span>{brand}</span>
                  </label>
                ))
              ) : (
                <span className="text-[12px] xl:text-[14px] text-[#999999]">
                  Brend tapılmadı
                </span>
              )}
            </div>
          )}
          <div
            className="flex flex-row items-center justify-between bg-[#f7f8fa] mx-4 mt-4 px-4 py-2 rounded-md cursor-pointer"
            onClick={() => setIsPageCountOpen(!isPageCountOpen)}
          >
            <span className="text-[14px] xl:text-[16px] text-[#000000] font-bold">
              Səhifələrin sayı
            </span>
            {isPageCountOpen ? (
              <FaChevronDown className="text-[14px] xl:text-[16px]" />
            ) : (
              <FaChevronRight className="text-[14px] xl:text-[16px]" />
            )}
          </div>
          {isPageCountOpen && (
            <div className="mx-4 mt-2 px-4 flex flex-col gap-2 max-h-40 overflow-y-auto custom-scrollbar">
              {allPageCounts.length > 0 ? (
                allPageCounts.map((count) => (
                  <label
                    key={count}
                    className="flex items-center gap-2 cursor-pointer text-[12px] xl:text-[14px]"
                  >
                    <input
                      type="checkbox"
                      checked={selectedPageCounts.has(count)}
                      onChange={() => handlePageCountChange(count)}
                      className="text-[#005bff] rounded"
                    />
                    <span>{count}</span>
                  </label>
                ))
              ) : (
                <span className="text-[12px] xl:text-[14px] text-[#999999]">
                  Səhifə sayı tapılmadı
                </span>
              )}
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="hidden lg:block relative w-full max-w-[970px] mx-auto mb-4">
            <Swiper
              onSwiper={(swiper) => {
                viewedSwiperRef.current = swiper;
                setIsViewedBeginning(swiper.isBeginning);
                setIsViewedEnd(swiper.isEnd);
              }}
              onSlideChange={handleViewedSlideChange}
              modules={[Navigation]}
              loop={false}
              navigation={{
                nextEl: '.viewed-swiper-button-next-custom',
                prevEl: '.viewed-swiper-button-prev-custom',
              }}
              className="myViewedSwiper"
              breakpoints={{
                0: { slidesPerView: 1, spaceBetween: 0 },
                640: { slidesPerView: 2, spaceBetween: 4 },
                768: { slidesPerView: 3, spaceBetween: 8 },
                1024: { slidesPerView: 4, spaceBetween: 10 },
                1280: { slidesPerView: 4, spaceBetween: 12 },
              }}
            >
              {categories
                .filter((cat, index) => index >= 1 && index <= 5)
                .map((cat) => {
                  const imageData = image.find(
                    (item) => item.label === cat.category
                  );
                  return (
                    <SwiperSlide key={`category-${cat.id}`}>
                      <div
                        className="group flex flex-row items-center gap-2 border border-[#dddddd] hover:border-[#f50809] rounded-md p-2 cursor-pointer transition-colors duration-300 w-full lg:max-w-[160px] xl:max-w-[250px]"
                        onClick={() => handleCategoryClick(cat)}
                      >
                        {imageData ? (
                          <img
                            src={imageData.img}
                            alt={imageData.label}
                            className="w-[60px] h-[68px] object-contain flex-shrink-0"
                          />
                        ) : (
                          <div className="w-[60px] h-[68px] flex items-center justify-center bg-gray-100 rounded flex-shrink-0">
                            <span className="text-xs text-gray-500">
                              No Image
                            </span>
                          </div>
                        )}
                        <div className="flex flex-col justify-center flex-grow min-w-0">
                          <p className="text-[14px] text-[#000000] transition-colors duration-300 group-hover:text-[#f50809] whitespace-wrap">
                            {cat.category}
                          </p>
                          <span className="text-[12px] text-[#999999]">
                            {
                              allProducts.filter(
                                (product) => product.category_id === cat.id
                              ).length
                            }{' '}
                            məhsul
                          </span>
                        </div>
                      </div>
                    </SwiperSlide>
                  );
                })}
            </Swiper>
            <button
              onClick={() => viewedSwiperRef.current?.slidePrev()}
              className={`viewed-swiper-button-prev-custom absolute top-1/2 -left-3 sm:-left-4 md:-left-5 lg:-left-6 -translate-y-1/2 z-20 p-2 bg-white rounded-full cursor-pointer shadow-lg ${
                isViewedBeginning
                  ? 'opacity-0 pointer-events-none'
                  : 'opacity-100'
              } hidden sm:flex`}
            >
              <GoArrowLeft className="text-3xl" />
            </button>
            <button
              onClick={() => viewedSwiperRef.current?.slideNext()}
              className={`viewed-swiper-button-next-custom absolute top-1/2 -right-3 sm:-right-4 md:-right-5 lg:-right-6 -translate-y-1/2 z-20 p-2 bg-white rounded-full cursor-pointer shadow-lg ${
                isViewedEnd ? 'opacity-0 pointer-events-none' : 'opacity-100'
              } hidden sm:flex`}
            >
              <GoArrowRight className="text-3xl" />
            </button>
          </div>
          <div className="hidden lg:flex justify-start mb-4">
            <select
              className="w-[200px] border border-[#dddddd] p-2 rounded-md outline-none"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="" disabled hidden>
                Çeşidləmə
              </option>
              <option value="popular">Populyar</option>
              <option value="newest">Yeniliklər</option>
              <option value="price-low-high">Öncə aşağı qiymət</option>
              <option value="price-high-low">Öncə yüksək qiymət</option>
              <option value="discount">Endirim məbləği ilə</option>
            </select>
          </div>
          {sortedAndFilteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center mt-20">
              <p className="text-[14px] text-[#9d9d9d] text-center mt-4">
                Seçilmiş filtrlərə uyğun məhsul tapılmadı.
              </p>
            </div>
          ) : (
            <>
              <div
                className={`
                              grid grid-cols-2 gap-1
                              sm:grid-cols-3 sm:gap-4
                              md:grid-cols-4 md:gap-2
                              lg:grid-cols-4 lg:gap-2
                              xl:grid-cols-4 lg:gap-6
                            `}
              >
                {sortedAndFilteredProducts
                  .slice(first, first + rows)
                  .map((product) => {
                    const variant = product.variants?.[0] || {};
                    const oldPrice = parseFloat(variant.old_price || 0);
                    const newPrice = parseFloat(variant.price || 0);
                    const hasDiscount = oldPrice > newPrice && oldPrice > 0;
                    const discountPercent = hasDiscount
                      ? Math.round(((oldPrice - newPrice) / oldPrice) * 100)
                      : 0;
                    const secondImage = product.images?.find(
                      (img) => img.position === 2
                    )?.original_url;
                    const currentQuantity = cartQuantities[product.id] || 0;
                    const isOutOfStock =
                      !variant || !product.available || variant.quantity <= 0;
                    const hasExpress = product.characteristics?.some(
                      (c) => c.permalink === 'ekspress'
                    );
                    const hasComingSoon = product.characteristics?.some(
                      (c) => c.title === 'TEZLİKLƏ!'
                    );
                    const hasFreeDelivery = product.characteristics?.some(
                      (c) => c.permalink === 'PULSUZ ÇATDIRILMA'
                    );
                    const hasBestseller = product.characteristics?.some(
                      (c) => c.permalink?.toLowerCase() === 'bestseller'
                    );
                    return (
                      <article
                        key={product.id}
                        className="flex flex-col justify-between w-full h-full sm:max-w-[170px] xl:max-w-full min-w-0 mx-auto px-1.5 py-3 rounded-md overflow-hidden bg-[#ffffff] relative transition-all duration-300 hover:shadow-[0_4px_20px_rgba(0,0,0,0.25)]"
                        onMouseEnter={() => setHoveredProductId(product.id)}
                        onMouseLeave={() => setHoveredProductId(null)}
                      >
                        {/* Etiketlər */}
                        <div className="absolute top-3 left-3 flex flex-col items-start gap-1 p-2 z-30">
                          {hasDiscount && (
                            <div className="bg-[#f8353e] text-[#ffffff] text-[10px] sm:text-[11px] lg:text-[12px] font-semibold px-2 py-1 rounded-md shadow-md">
                              -{discountPercent}%
                            </div>
                          )}
                          {isOutOfStock && (
                            <div className="bg-[#000000] text-[#ffffff] text-[10px] sm:text-[11px] lg:text-[12px] font-semibold px-2 py-1 rounded-md shadow-md">
                              Satıldı
                            </div>
                          )}
                          {hasBestseller && (
                            <div className="bg-[#005bff] text-[#ffffff] text-[10px] sm:text-[11px] lg:text-[12px] font-semibold px-2 py-1 rounded-md shadow-md">
                              Bestseller
                            </div>
                          )}
                          {hasComingSoon && (
                            <div className="bg-[#005bff] text-[#ffffff] text-[10px] sm:text-[11px] lg:text-[12px] font-semibold px-2 py-1 rounded-md shadow-md">
                              TEZLİKLƏ!
                            </div>
                          )}
                          {hasFreeDelivery && (
                            <div className="bg-[#005bff] text-[#ffffff] text-[8.8px] sm:text-[10px] lg:text-[11px] font-semibold px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-md shadow-md">
                              PULSUZ ÇATDIRILMA
                            </div>
                          )}
                          {hasExpress && (
                            <div className="bg-[#dcfe5b] text-[#000000] text-[10px] sm:text-[11px] lg:text-[12px] font-semibold px-2 py-1 rounded-md shadow-md">
                              Ekspress
                            </div>
                          )}
                        </div>

                        {/* Sevimlilər ikonu */}
                        <div className="absolute top-3 right-3 p-2 z-30">
                          <FaHeart
                            className="text-[18px] sm:text-[19px] lg:text-[20px] text-[#f50809] cursor-pointer"
                            onClick={() => handleLikeToggle(product)}
                          />
                        </div>

                        {/* Şəkil */}
                        <Link
                          to={`/products/${product.permalink}`}
                          className="block"
                        >
                          <div className="w-full h-[180px] sm:h-[200px] md:h-[220px] flex items-center justify-center bg-[#ffffff] overflow-hidden relative group">
                            <img
                              src={
                                product.first_image?.original_url ||
                                '/no-image.png'
                              }
                              alt={product.title}
                              className="w-[60%] sm:w-[65%] h-fit object-contain transition-opacity duration-300"
                            />
                            {secondImage && (
                              <img
                                src={secondImage}
                                alt={`${product.title} - second`}
                                className="w-[60%] sm:w-[65%] h-fit object-contain absolute inset-0 m-auto opacity-0 pointer-events-none lg:group-hover:opacity-100 lg:pointer-events-auto"
                              />
                            )}
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                openModal(product);
                              }}
                              className="absolute inset-x-2 bottom-0 flex items-center justify-center transition-all duration-300 z-20 opacity-0 translate-y-4 pointer-events-none lg:group-hover:opacity-100 lg:group-hover:translate-y-0 lg:group-hover:pointer-events-auto"
                            >
                              <div className="bg-[#eeeeeee6] text-[#000000] font-medium py-1 sm:py-1.5 w-full text-center rounded-md shadow-sm text-[12px] sm:text-[13px] lg:text-[14px]">
                                Sürətli görünüş
                              </div>
                            </button>
                          </div>
                        </Link>

                        {/* Məzmun */}
                        <div className="flex flex-col flex-1 p-2">
                          {/* Məhsul məlumatları (həmişə görünür) */}
                          <div>
                            <div className="flex flex-row items-center justify-start sm:gap-3 flex-wrap">
                              <div className="text-[16px] sm:text-[14px] xl:text-[18px] font-semibold text-gray-900">
                                {newPrice.toFixed(2)} AZN
                              </div>
                              {hasDiscount && (
                                <div className="text-[14px] sm:text-[12px] xl:text-[16px] line-through text-gray-500">
                                  {oldPrice.toFixed(2)} AZN
                                </div>
                              )}
                            </div>
                            <h3 className="text-[12px] sm:text-[13px] lg:text-[14px] text-[#000000] hover:text-[#f50809] font-semibold leading-snug line-clamp-2 mt-1">
                              {product.title || 'Məhsul adı'}
                            </h3>
                            <div className="flex items-center gap-2 mt-2 sm:mt-3">
                              <div className="flex space-x-1 text-[16px] sm:text-[17px] lg:text-[18px] cursor-default select-none">
                                {[...Array(5)].map((_, index) => (
                                  <span key={index} className="text-gray-300">
                                    <FaRegStar />
                                  </span>
                                ))}
                              </div>
                              <div className="flex items-center gap-1 text-gray-500 hover:text-[#000000]">
                                <FaRegCommentDots className="text-[14px] sm:text-[15px] lg:text-[16px]" />
                                <span className="text-[12px] sm:text-[13px] lg:text-[14px]">
                                  {product.reviews_count_cached || 0}
                                </span>
                              </div>
                            </div>
                          </div>
                          {/* Əməliyyatlar - Mobil/desktopa görə fərqli davranış */}
                          <div className="mt-auto h-[50px] sm:h-[55px] lg:h-[60px] flex items-end">
                            {/* 0-1024px: Həmişə görünür */}
                            <div className="w-full lg:hidden">
                              {currentQuantity > 0 ? (
                                <div className="flex h-auto w-full max-w-[120px] sm:max-w-[130px] lg:max-w-[140px] items-center justify-between gap-1 rounded-md">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleQuantityChange(product, -1);
                                    }}
                                    className="rounded-l-md bg-[#f50809] px-1 py-1 text-white sm:px-1.5 sm:py-2"
                                  >
                                    <FaMinus className="text-[14px] sm:text-[15px] lg:text-[16px] text-white" />
                                  </button>
                                  <div className="flex items-center gap-0.5 bg-white p-1 text-[10px] sm:text-[11px] lg:text-[12px] font-medium text-black sm:gap-1 sm:p-1.5">
                                    {currentQuantity} <span>ədəd</span>
                                  </div>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleQuantityChange(product, 1);
                                    }}
                                    className="rounded-r-md bg-[#f50809] px-1 py-1 text-white sm:px-1.5 sm:py-2"
                                  >
                                    <FaPlus className="text-[14px] sm:text-[15px] lg:text-[16px] text-white" />
                                  </button>
                                </div>
                              ) : (
                                <button
                                  className={`flex h-auto w-full max-w-[120px] sm:max-w-[130px] lg:max-w-[140px] cursor-pointer items-center justify-center gap-1 rounded-md px-1 py-1 text-white transition-colors duration-300 sm:gap-2 sm:px-1.5 sm:py-2 ${
                                    isOutOfStock
                                      ? 'bg-[#1a6bff] cursor-not-allowed'
                                      : 'bg-[#f50809]'
                                  }`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    if (isOutOfStock) {
                                      handleOpenPreorder(product);
                                    } else {
                                      addToCart(product);
                                    }
                                  }}
                                >
                                  {!isOutOfStock && (
                                    <BsCart3 className="text-[14px] sm:text-[15px] lg:text-[16px] font-black text-white" />
                                  )}
                                  <span className="text-[11px] sm:text-[12px] lg:text-[13px] font-medium text-white">
                                    {isOutOfStock ? 'Ön sifariş' : 'Səbətə at'}
                                  </span>
                                </button>
                              )}
                            </div>
                            {/* 1024px+: Hover zamanı görünür */}
                            <div
                              className={`w-full hidden lg:block transition-all duration-300 transform opacity-0 translate-y-2 ${
                                hoveredProductId === product.id
                                  ? 'opacity-100 translate-y-0'
                                  : 'pointer-events-none'
                              }`}
                            >
                              {currentQuantity > 0 ? (
                                <div className="flex h-auto w-full max-w-[120px] sm:max-w-[130px] lg:max-w-[140px] items-center justify-between gap-1 rounded-md">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleQuantityChange(product, -1);
                                    }}
                                    className="rounded-l-md bg-[#f50809] px-1 py-1 text-white sm:px-1.5 sm:py-2"
                                  >
                                    <FaMinus className="text-[14px] sm:text-[15px] lg:text-[16px] text-white" />
                                  </button>
                                  <div className="flex items-center gap-0.5 bg-white p-1 text-[10px] sm:text-[11px] lg:text-[12px] font-medium text-black sm:gap-1 sm:p-1.5">
                                    {currentQuantity} <span>ədəd</span>
                                  </div>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleQuantityChange(product, 1);
                                    }}
                                    className="rounded-r-md bg-[#f50809] px-1 py-1 text-white sm:px-1.5 sm:py-2"
                                  >
                                    <FaPlus className="text-[14px] sm:text-[15px] lg:text-[16px] text-white" />
                                  </button>
                                </div>
                              ) : (
                                <button
                                  className={`flex h-auto w-full max-w-[120px] sm:max-w-[130px] lg:max-w-[140px] cursor-pointer items-center justify-center gap-1 rounded-md px-1 py-1 text-white transition-colors duration-300 sm:gap-2 sm:px-1.5 sm:py-2 ${
                                    isOutOfStock
                                      ? 'bg-[#1a6bff] cursor-not-allowed'
                                      : 'bg-[#f50809]'
                                  }`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    if (isOutOfStock) {
                                      handleOpenPreorder(product);
                                    } else {
                                      addToCart(product);
                                    }
                                  }}
                                >
                                  {!isOutOfStock && (
                                    <BsCart3 className="text-[14px] sm:text-[15px] lg:text-[16px] font-black text-white" />
                                  )}
                                  <span className="text-[11px] sm:text-[12px] lg:text-[13px] font-medium text-white">
                                    {isOutOfStock ? 'Ön sifariş' : 'Səbətə at'}
                                  </span>
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
              </div>
              <div className="flex items-center justify-between my-4">
                {/* Mobil görünüş */}
                <div className="flex md:hidden flex-col items-center gap-3 w-full">
                  {/* Yuxarıda səhifə nömrələri */}
                  <div className="flex items-center gap-2">
                    {[1, 2, 3].map((page) => {
                      const pageFirst = (page - 1) * rows;
                      return (
                        <button
                          key={page}
                          onClick={() =>
                            onPageChange({ first: pageFirst, rows })
                          }
                          className={`w-8 h-8 p-2 rounded-md text-[14px] ${
                            first === pageFirst
                              ? 'bg-[#005bff] text-white'
                              : 'text-black hover:bg-[#f9f9fa]'
                          }`}
                        >
                          {page}
                        </button>
                      );
                    })}
                    <span className="px-2 text-[#666]">...</span>
                    <button
                      onClick={() =>
                        onPageChange({
                          first:
                            (Math.ceil(
                              sortedAndFilteredProducts.length / rows
                            ) -
                              1) *
                            rows,
                          rows,
                        })
                      }
                      className="w-8 h-8 p-2 rounded-md text-[14px] text-black hover:bg-[#f9f9fa]"
                    >
                      {Math.ceil(sortedAndFilteredProducts.length / rows)}
                    </button>
                  </div>
                  {/* Aşağıda Geri / İrəli düymələri */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        onPageChange({ first: Math.max(0, first - rows), rows })
                      }
                      disabled={first === 0}
                      className="flex items-center p-2.5 rounded-md text-black bg-[#f9f9fa] hover:bg-[#eeeeee] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <FaChevronLeft className="mr-2 text-[14px]" />
                      <span className="text-[14px]">Geri</span>
                    </button>
                    <button
                      onClick={() =>
                        onPageChange({
                          first: Math.min(
                            sortedAndFilteredProducts.length - rows,
                            first + rows
                          ),
                          rows,
                        })
                      }
                      disabled={
                        first + rows >= sortedAndFilteredProducts.length
                      }
                      className="flex items-center p-2.5 rounded-md text-black bg-[#f9f9fa] hover:bg-[#eeeeee] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span className="text-[14px]">İrəli</span>
                      <FaChevronRight className="ml-1 text-[14px]" />
                    </button>
                  </div>
                </div>
                {/* Desktop görünüş */}
                <div className="hidden md:flex items-center gap-4 w-full max-w-[970px] justify-between">
                  {/* Səhifə nəvqasiyası */}
                  <div className="flex items-center gap-2">
                    {/* Geri düyməsi */}
                    <button
                      onClick={() =>
                        onPageChange({
                          first: Math.max(0, first - rows),
                          rows: rows,
                        })
                      }
                      disabled={first === 0}
                      className="flex items-center p-2.5 rounded-md text-[#000000] bg-[#f9f9fa] hover:bg-[#eeeeee] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <FaChevronLeft className="mr-2 text-[14px]" />
                      <span className="text-[14px]">Geri</span>
                    </button>
                    {/* Səhifə nömrələri */}
                    {[
                      ...Array(
                        Math.ceil(sortedAndFilteredProducts.length / rows)
                      ),
                    ].map((_, index) => {
                      const page = index + 1;
                      const pageFirst = (page - 1) * rows;
                      const totalPages = Math.ceil(
                        sortedAndFilteredProducts.length / rows
                      );
                      // Əgər səhifə sayı çoxdursa, sadəcə cari və yaxınlıqdakı səhifələri göstər
                      const showPage =
                        page === 1 ||
                        page === totalPages ||
                        (page >= Math.floor(first / rows) - 1 &&
                          page <= Math.floor(first / rows) + 3);
                      if (showPage) {
                        return (
                          <button
                            key={page}
                            onClick={() =>
                              onPageChange({ first: pageFirst, rows: rows })
                            }
                            className={`w-8 h-8 p-2 rounded-md text-[14px] ${
                              first === pageFirst
                                ? 'bg-[#005bff] text-[#ffffff]'
                                : 'text-[#000000] hover:bg-[#f9f9fa]'
                            }`}
                          >
                            {page}
                          </button>
                        );
                      }
                      // Nöqtələri göstərmək üçün
                      else if (page === 2 && Math.floor(first / rows) > 3) {
                        return (
                          <span
                            key="start-dots"
                            className="px-2 text-[#666666]"
                          >
                            ...
                          </span>
                        );
                      } else if (
                        page === totalPages - 1 &&
                        Math.floor(first / rows) < totalPages - 4
                      ) {
                        return (
                          <span key="end-dots" className="px-2 text-[#666666]">
                            ...
                          </span>
                        );
                      }
                      return null;
                    })}
                    {/* İrəli düyməsi */}
                    <button
                      onClick={() =>
                        onPageChange({
                          first: Math.min(
                            sortedAndFilteredProducts.length - rows,
                            first + rows
                          ),
                          rows: rows,
                        })
                      }
                      disabled={
                        first + rows >= sortedAndFilteredProducts.length
                      }
                      className="flex items-center p-2.5 rounded-md text-[#000000] bg-[#f9f9fa] hover:bg-[#eeeeee] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span className="text-[14px]">İrəli</span>
                      <FaChevronRight className="ml-1 text-[14px]" />
                    </button>
                  </div>
                  {/* Səhifə seçimi dropdown */}
                  <div className="flex items-center">
                    <span className="text-[14px] mr-2">Səhifə:</span>
                    <select
                      value={Math.floor(first / rows) + 1}
                      onChange={(e) => {
                        const selectedPage = parseInt(e.target.value);
                        const newFirst = (selectedPage - 1) * rows;
                        onPageChange({ first: newFirst, rows: rows });
                      }}
                      className="border border-gray-300 px-3 py-1 rounded-md text-[14px]"
                    >
                      {[
                        ...Array(
                          Math.ceil(sortedAndFilteredProducts.length / rows)
                        ),
                      ].map((_, index) => {
                        const page = index + 1;
                        return (
                          <option key={page} value={page}>
                            {page}
                          </option>
                        );
                      })}
                    </select>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Viewed Products Carousel */}
      {!showOrderForm && filteredViewedProducts.length > 0 && (
        <div className="w-full md:my-5">
          <div className="flex flex-col max-w-[1428px] mx-auto px-4 lg:px-16">
            <div className="flex flex-row items-center gap-6">
              <h2 className="text-[24px] sm:text-[28px] md:text-[32px] text-[#000000] font-normal">
                Baxdığınız
              </h2>
              <button
                onClick={() => {
                  localStorage.removeItem('viewedProducts');
                  setViewedProducts([]);
                }}
                className="text-[14px] text-[#000000] font-normal bg-[#eeeeee] hover:bg-[#dddddd] px-2 py-1 rounded-md cursor-pointer transition-colors duration-300"
              >
                Təmizlə
              </button>
            </div>
            <div className="relative group w-full max-w-[1428px] mx-auto px-2 sm:px-4 lg:px-[4px] mt-4">
              <Swiper
                onSwiper={(swiper) => {
                  viewedSwiperRef.current = swiper;
                  setIsViewedBeginning(swiper.isBeginning);
                }}
                onSlideChange={handleViewedSlideChange}
                modules={[Navigation]}
                loop={false}
                navigation={{
                  nextEl: '.viewed-swiper-button-next-custom',
                  prevEl: '.viewed-swiper-button-prev-custom',
                }}
                className="myViewedSwiper"
                breakpoints={{
                  0: { slidesPerView: 2, spaceBetween: 10 },
                  640: { slidesPerView: 3, spaceBetween: 15 },
                  768: { slidesPerView: 4, spaceBetween: 20 },
                  1024: { slidesPerView: 4, spaceBetween: 25 },
                  1280: { slidesPerView: 7, spaceBetween: 30 },
                }}
              >
                {filteredViewedProducts.map((prod) => {
                  const variant = prod.variants?.[0] || {};
                  const secondImage = prod.images?.find(
                    (img) => img.position === 2
                  )?.original_url;
                  return (
                    <SwiperSlide key={`viewed-${prod.id}`}>
                      <article
                        className="flex flex-col h-full bg-white rounded overflow-hidden cursor-pointer"
                        onMouseEnter={() => setHoveredProductId(prod.id)}
                        onMouseLeave={() => setHoveredProductId(null)}
                      >
                        <Link
                          to={`/products/${prod.permalink}`}
                          rel="noopener noreferrer"
                        >
                          <div className="w-full h-[140px] sm:h-[180px] md:h-[220px] lg:h-[260px] flex items-center justify-center bg-white overflow-hidden">
                            <img
                              src={
                                hoveredProductId === prod.id && secondImage
                                  ? secondImage
                                  : prod.first_image?.original_url ||
                                    prod.images?.[0]?.original_url
                              }
                              alt={prod.title}
                              className="w-full h-full object-contain transition-all duration-300"
                            />
                          </div>
                        </Link>
                        <div className="flex flex-col flex-1 p-2">
                          <div className="text-[14px] md:text-[16px] font-semibold text-black">
                            {Number(variant.price || 0).toFixed(2)} AZN
                          </div>
                          <h3 className="text-[12px] md:text-[14px] text-black hover:text-[#f50809] leading-snug line-clamp-2">
                            {prod.title || 'Məhsul adı'}
                          </h3>
                        </div>
                      </article>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
              {/* Prev button */}
              <button
                onClick={() => viewedSwiperRef.current?.slidePrev()}
                className={`viewed-swiper-button-prev-custom absolute top-1/2 -left-3 sm:-left-4 md:-left-5 lg:-left-6 -translate-y-1/2 z-20 p-2 bg-white rounded-full shadow-lg ${
                  isViewedBeginning ? 'opacity-0 -translate-x-4' : 'opacity-100'
                } hidden sm:flex`}
              >
                <GoArrowLeft className="text-lg" />
              </button>
              {/* Next button */}
              <button
                onClick={() => viewedSwiperRef.current?.slideNext()}
                className={`viewed-swiper-button-next-custom absolute top-1/2 -right-3 sm:-right-4 md:-right-5 lg:-right-6 -translate-y-1/2 z-20 p-2 bg-white rounded-full shadow-lg ${
                  isViewedEnd ? 'opacity-0 translate-x-4' : 'opacity-100'
                } hidden sm:flex`}
              >
                <GoArrowRight className="text-lg" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick View Modal */}
      {isModalOpen && selectedProduct && (
        <div
          className="fixed inset-0 bg-[#0a0a0a98] flex items-center justify-center z-50 cursor-pointer"
          onClick={closeModal}
        >
          <div
            ref={modalRef}
            className="flex flex-col md:flex-row w-[95%] md:w-[982px] h-auto md:h-[530px] p-4 md:p-8 rounded-lg overflow-hidden bg-[#ffffff] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-[#000000] z-50 cursor-pointer"
            >
              <RiCloseFill className="text-[24px]" />
            </button>
            <div className="w-full md:w-[45%] h-fit">
              <div className="relative group w-full h-auto rounded-md">
                <Swiper
                  modules={[Navigation, Pagination]}
                  spaceBetween={0}
                  slidesPerView={1}
                  loop={selectedProduct.images?.length > 1}
                  onSwiper={onSwiperInit}
                  onSlideChange={onSlideChange}
                  pagination={{
                    el: '.custom-swiper-pagination',
                    clickable: true,
                    renderBullet: (index, className) => {
                      return `<span class="${className} custom-bullet"></span>`;
                    },
                  }}
                  className="h-[400px] w-full"
                >
                  {selectedProduct.images?.length > 0 ? (
                    selectedProduct.images.map((image) => (
                      <SwiperSlide key={image.id}>
                        <Link
                          to={`/products/${selectedProduct.permalink}`}
                          rel="noopener noreferrer"
                        >
                          <img
                            src={image.original_url}
                            alt={selectedProduct.title}
                            className="w-full h-full object-contain object-center rounded-md cursor-pointer"
                          />
                        </Link>
                      </SwiperSlide>
                    ))
                  ) : (
                    <SwiperSlide>
                      <img
                        src="/no-image.png"
                        alt="Şəkil yoxdur"
                        className="w-full h-full object-contain object-center rounded-md"
                      />
                    </SwiperSlide>
                  )}
                </Swiper>
                <button
                  onClick={() => swiperRef.current?.slidePrev()}
                  className={`absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-white bg-opacity-70 hover:bg-opacity-100 rounded-full shadow-md cursor-pointer transition-all duration-300 transform -translate-x-full opacity-0 group-hover:translate-x-0 group-hover:opacity-100 ${
                    isFirstSlide
                      ? 'cursor-not-allowed text-gray-400 opacity-0'
                      : 'text-gray-700 hover:text-black'
                  }`}
                  disabled={isFirstSlide}
                >
                  <GoArrowLeft className="text-3xl" />
                </button>
                <button
                  onClick={() => swiperRef.current?.slideNext()}
                  className={`absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-white bg-opacity-70 hover:bg-opacity-100 rounded-full shadow-md cursor-pointer transition-all duration-300 transform translate-x-full opacity-0 group-hover:translate-x-0 group-hover:opacity-100 ${
                    isLastSlide
                      ? 'cursor-not-allowed text-gray-400 opacity-0'
                      : 'text-gray-700 hover:text-black'
                  }`}
                  disabled={isLastSlide}
                >
                  <GoArrowRight className="text-3xl" />
                </button>
              </div>
              <div className="custom-swiper-pagination mt-[15px] flex justify-center"></div>
              <style jsx>{`
                .swiper-pagination-bullet {
                  background-color: #333;
                  width: 8px;
                  height: 8px;
                  border-radius: 9999px;
                  transition: all 0.3s ease;
                  margin: 0 4px;
                }
                .swiper-pagination-bullet-active {
                  background-color: #dc0708;
                  width: 25px;
                }
              `}</style>
            </div>
            <div className="w-full md:w-[55%] flex flex-col flex-1 justify-start">
              <div className="flex flex-row items-center gap-2 mt-2 sm:mt-0">
                {(() => {
                  const variant = selectedProduct.variants?.[0];
                  const oldPrice = parseFloat(variant?.old_price || 0);
                  const newPrice = parseFloat(variant?.price || 0);
                  const hasDiscount = oldPrice > newPrice && oldPrice > 0;
                  const discountPercent = hasDiscount
                    ? Math.round(((oldPrice - newPrice) / oldPrice) * 100)
                    : 0;
                  const isOutOfStock =
                    !variant ||
                    !selectedProduct.available ||
                    (variant.quantity || 0) <= 0;
                  const hasExpress = selectedProduct.characteristics?.some(
                    (c) => c.permalink === 'ekspress'
                  );
                  const hasComingSoon = selectedProduct.characteristics?.some(
                    (c) => c.title === 'TEZLİKLƏ!'
                  );
                  const hasFreeDelivery = selectedProduct.characteristics?.some(
                    (c) => c.permalink === 'PULSUZ ÇATDIRILMA'
                  );
                  const hasBestseller = selectedProduct.characteristics?.some(
                    (c) => c.permalink?.toLowerCase() === 'bestseller'
                  );
                  return (
                    <>
                      {hasDiscount && (
                        <div className="bg-[#f8353e] text-[#ffffff] text-[12px] font-semibold px-2 py-1 rounded-md shadow-md">
                          -{discountPercent}%
                        </div>
                      )}
                      {isOutOfStock && (
                        <div className="bg-[#000000] text-[#ffffff] text-[12px] font-semibold px-2 py-1 rounded-md shadow-md">
                          Satıldı
                        </div>
                      )}
                      {hasBestseller && (
                        <div className="bg-[#005bff] text-[#ffffff] text-[12px] font-semibold px-2 py-1 rounded-md shadow-md">
                          Bestseller
                        </div>
                      )}
                      {hasComingSoon && (
                        <div className="bg-[#005bff] text-[#ffffff] text-[12px] font-semibold px-2 py-1 rounded-md shadow-md">
                          TEZLİKLƏ!
                        </div>
                      )}
                      {hasFreeDelivery && (
                        <div className="bg-[#005bff] text-[#ffffff] text-[12px] font-semibold px-2 py-1 rounded-md shadow-md">
                          PULSUZ ÇATDIRILMA
                        </div>
                      )}
                      {hasExpress && (
                        <div className="bg-[#dcfe5b] text-[#000000] text-[12px] font-semibold px-2 py-1 rounded-md shadow-md">
                          Ekspress
                        </div>
                      )}
                    </>
                  );
                })()}
              </div>
              <h2 className="text-[24px] font-semibold text-[#000000] mt-2">
                {selectedProduct.title || 'Məhsul adı'}
              </h2>
              <div className="flex flex-row items-center justify-start gap-3 text-[12px] text-gray-400 mt-2">
                {selectedProduct.variants?.[0]?.sku && (
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">Artikul:</span>
                    <span>{selectedProduct.variants[0].sku}</span>
                  </div>
                )}
                {selectedProduct.unit && (
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">Ölçü vahidi:</span>
                    <span>
                      {selectedProduct.unit === 'pce'
                        ? 'ədəd'
                        : selectedProduct.unit}
                    </span>
                  </div>
                )}
              </div>
              <div className="flex flex-row items-center gap-3 mt-2">
                <div className="text-[26px] font-semibold text-gray-900">
                  {Number(selectedProduct.variants?.[0]?.price || 0).toFixed(2)}{' '}
                  AZN
                </div>
                {selectedProduct.variants?.[0]?.old_price &&
                  selectedProduct.variants[0].old_price !==
                    selectedProduct.variants[0].price && (
                    <div className="text-[26px] line-through text-gray-500">
                      {Number(
                        selectedProduct.variants[0].old_price || 0
                      ).toFixed(2)}{' '}
                      AZN
                    </div>
                  )}
              </div>
              {selectedProduct.variants?.[0]?.old_price &&
                selectedProduct.variants[0].old_price >
                  selectedProduct.variants[0].price && (
                  <div className="text-[#f50809] text-[14px] font-semibold mt-2">
                    Qənaət:{' '}
                    {Number(
                      selectedProduct.variants[0].old_price -
                        selectedProduct.variants[0].price
                    ).toFixed(2)}{' '}
                    AZN
                  </div>
                )}
              <div className="flex items-center gap-2 mt-2">
                <div className="flex space-x-1 text-[18px]">
                  {[...Array(5)].map((_, index) => (
                    <span key={index} className="text-gray-300">
                      <FaRegStar />
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-1 text-gray-500 hover:text-[#000000]">
                  <FaRegCommentDots className="text-[16px]" />
                  <span className="text-[14px] border-b border-dashed border-gray-400 hover:border-[#000000]">
                    {selectedProduct.reviews_count_cached || 0} Rəy yaz
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 mt-10">
                <span
                  className={`w-2 h-2 rounded-full ${
                    selectedProduct.variants?.[0]?.quantity > 0 &&
                    selectedProduct.available
                      ? 'bg-[#0fce2d]'
                      : 'bg-[#f50809]'
                  }`}
                ></span>
                <span className="text-[14px] text-[#000000] font-bold">
                  {selectedProduct.variants?.[0]?.quantity > 0 &&
                  selectedProduct.available
                    ? 'Mövcuddur'
                    : 'Mövcud deyil'}
                </span>
              </div>
              <div className="flex flex-col mt-4">
                <div className="flex flex-row items-center justify-start gap-8">
                  {cartQuantities[selectedProduct.id] > 0 ? (
                    <div className="flex items-center justify-between w-full h-auto gap-2 rounded-md">
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleModalQuantityChangeInModal(-1);
                        }}
                        className="h-[55px] w-[55px] text-[#ffffff] bg-[#f50809] p-4 rounded-l-md"
                      >
                        <FaMinus className="text-[20px] text-[#ffffff]" />
                      </button>
                      <Link
                        to="/cart"
                        className="flex flex-col items-center h-[55px] w-full bg-[#f7f8fa] text-[14px] text-[#000000] hover:text-[#f50809] font-medium p-2"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex flex-row items-center gap-1">
                          <span>{cartQuantities[selectedProduct.id]}</span>
                          <span>ədəd</span>
                        </div>
                        <span>Səbətə keç</span>
                      </Link>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleModalQuantityChangeInModal(1);
                        }}
                        className="h-[55px] w-[55px] text-[#ffffff] bg-[#f50809] p-4 rounded-r-md"
                      >
                        <FaPlus className="text-[20px] text-[#ffffff]" />
                      </button>
                    </div>
                  ) : (
                    <button
                      className={`flex items-center justify-center h-[55px] w-full p-2 gap-2 rounded-md cursor-pointer ${
                        selectedProduct.variants?.[0]?.quantity === 0 ||
                        !selectedProduct.available
                          ? 'bg-[#1a6bff] cursor-not-allowed'
                          : 'bg-[#f50809] hover:bg-[#e00708]'
                      }`}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (
                          selectedProduct.variants?.[0]?.quantity === 0 ||
                          !selectedProduct.available
                        ) {
                          handleOpenPreorder(selectedProduct); // Use the handler
                        } else {
                          addToCart(selectedProduct);
                        }
                      }}
                    >
                      {!(
                        selectedProduct.variants?.[0]?.quantity === 0 ||
                        !selectedProduct.available
                      ) && (
                        <BsCart3 className="text-[16px] font-black text-white sm:text-[20px]" />
                      )}
                      <span className="text-[16px] text-[#ffffff] font-medium">
                        {selectedProduct.variants?.[0]?.quantity === 0 ||
                        !selectedProduct.available
                          ? 'Ön sifariş'
                          : 'Səbətə at'}
                      </span>
                    </button>
                  )}
                  <div className="flex items-center justify-center">
                    {likedProductIds[selectedProduct.id] ? (
                      <FaHeart
                        className="text-[24px] text-[#f50809] cursor-pointer"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleLikeToggle(selectedProduct);
                        }}
                      />
                    ) : (
                      <FaRegHeart
                        className="text-[24px] text-[#777777] hover:text-[#f50809] cursor-pointer"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleLikeToggle(selectedProduct);
                        }}
                      />
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-center mt-4">
                  <Link
                    to={`/products/${selectedProduct.permalink}`}
                    className="text-[14px] text-[#000000] hover:text-[#f50809] border-b border-dashed border-gray-400 hover:border-[#f50809]"
                  >
                    Məhsul səhifəsini açın
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Favorites Limit Modal */}
      {isFavoritesLimitOpen && (
        <div
          className="fixed inset-0 bg-[#0a0a0a98] flex items-center justify-center z-50 cursor-pointer"
          onClick={closeLimitModal}
        >
          <div
            ref={limitModalRef}
            className="bg-white w-[400px] h-[184px] py-4 px-6 rounded-lg shadow-lg max-w-md relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeLimitModal}
              className="absolute top-3 right-3 text-[#000000] z-10"
            >
              <RiCloseFill className="text-[26px]" />
            </button>
            <h3 className="text-[20px] font-semibold text-[#000000] mb-2">
              Diqqət!
            </h3>
            <p className="text-[16px] text-[#000000] mb-6">
              Sevimlilər siyahınıza 20-dən az məhsul əlavə edə bilərsiniz
            </p>
            <Link
              to={'/Favorites'}
              className="bg-[#f50809] text-white px-6 py-3 rounded-md hover:bg-[#e00708] transition"
            >
              Sevimlilərə keçin
            </Link>
          </div>
        </div>
      )}

      {/* Preorder Modal */}
      {isPreorderOpen && preorderProduct && (
        <div
          className="w-full h-screen fixed top-0 left-0 flex items-center justify-center bg-[#0a0a0a98] z-[100]"
          onClick={handleCloseForm}
        >
          <div
            ref={preorderModalRef}
            className="bg-white w-[440px] h-auto max-h-[90vh] overflow-hidden py-4 px-6 rounded-md relative flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-row items-center justify-between mb-4 flex-shrink-0">
              <h2 className="text-[20px] text-black font-bold">Ön sifariş</h2>
              <button onClick={handleCloseForm}>
                <RiCloseFill className="text-[20px] text-black font-bold" />
              </button>
            </div>
            <div
              className="flex-grow overflow-y-auto"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              <style jsx>{`
                div::-webkit-scrollbar {
                  display: none;
                }
              `}</style>
              <div className="flex flex-col mb-5">
                <p className="text-[16px] text-black font-medium">
                  Ön sifariş – kitabların anbarda olmadığı halda sifariş vermək
                  imkanıdır. Bizim operator tezliklə sizinlə əlaqə saxlayacaq və
                  iki seçim təklif edəcək:
                </p>
                <p className="text-[16px] text-black font-medium">
                  1. Ola bilər ki, kitab artıq yoldadır və tezliklə mağaza
                  qiyməti ilə anbarda olacaq. Biz sizin əlaqə məlumatlarınızı
                  əldə edəcək və kitab anbarda olarkən sizə xəbər verəcəyik.
                </p>
                <p className="text-[16px] text-black font-medium">
                  2. Sizin üçün özəl sifarişlə kitab gətirə bilərik, lakin
                  qiymət hazırda saytda göstəriləndən fərqli ola bilər.
                </p>
              </div>
              <form
                onSubmit={handleSubmit}
                action="#"
                className="space-y-4"
                data-alert="Müraciətiniz uğurla göndərildi. Ən qısa zamanda sizinlə əlaqə saxlayacağıq."
                data-form-name="callback"
              >
                <input
                  name="feedback[subject]"
                  type="hidden"
                  defaultValue="Ön sifariş"
                />
                <input
                  name="feedback[content]"
                  type="hidden"
                  defaultValue="Ön sifariş"
                />
                <input
                  name="feedback[from]"
                  type="hidden"
                  defaultValue="info@alinino.az"
                />
                <a
                  href={`https://api.whatsapp.com/send/?phone=994513122440&text=${encodeURIComponent(`Salam. Öncədən sifariş etmək istəyirəm «${preorderProduct?.title || ''}» ${preorderProduct ? `https://alinino.az/product/${preorderProduct.permalink}` : 'https://alinino.az/'}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-row items-center justify-center gap-1 w-full border-2 border-[#25d366] py-2 rounded cursor-pointer"
                >
                  <FaWhatsapp className="text-[22px] text-[#25d366]" />
                  <p className="text-[18px] text-[#25d366] font-normal">
                    WhatsApp-da ön sifariş
                  </p>
                </a>
                <div className="flex flex-col">
                  <label className="mb-1">Adınız</label>
                  <input
                    type="text"
                    name="feedback[name]"
                    className="border border-[#dddddd] outline-none rounded px-3 py-2"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="mb-1">
                    E-Mail <span className="text-[#dc0708]">*</span>
                  </label>
                  <input
                    type="email"
                    name="feedback[email]"
                    className="border border-[#dddddd] outline-none rounded px-3 py-2"
                    required
                  />
                </div>
                <div className="flex flex-col">
                  <label className="mb-1">
                    Əlaqə nömrəsi <span className="text-[#dc0708]">*</span>
                  </label>
                  <input
                    type="tel"
                    name="feedback[phone]"
                    className="border border-[#dddddd] outline-none rounded px-3 py-2"
                    required
                  />
                </div>
                <div className="flex flex-col">
                  <label className="mb-1">Rəylər</label>
                  <textarea
                    name="feedback[message]"
                    className="h-[100px] border border-[#dddddd] outline-none rounded px-3 py-2"
                  ></textarea>
                </div>
                <div className="flex justify-center">
                  <ReCAPTCHA
                    sitekey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"
                    onChange={handleRecaptchaChange}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full h-[50px] text-[#ffffff] bg-[#0052e6] hover:bg-[#007aff] font-medium text-[20px] py-2 rounded"
                >
                  Müraciət edin
                </button>
                <input
                  type="hidden"
                  defaultValue=""
                  className="js-feedback-fields js-feedback-fields-cart"
                  data-title="Səbətin tərkibi"
                />
                <input
                  type="hidden"
                  defaultValue="https://alinino.az/"
                  className="js-feedback-fields js-feedback-fields-url"
                  data-title="Səhifədən göndərilib"
                />
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Scroll Top Button */}
      {showScrollTop && (
        <div className="fixed bottom-8 right-8 z-50">
          <button
            onClick={scrollToTop}
            className="relative w-12 h-12 bg-[#005bff] text-white rounded-full shadow-lg transition-all duration-300 flex items-center justify-center scroll-top-button z-10"
            aria-label="Yuxarı qalx"
          >
            <FaChevronUp className="text-[22px] hover-arrow" />
          </button>
        </div>
      )}
    </>
  );
}

export default Collection;
