import React, { useState } from 'react';
import '../../styles/components/admin/AdminProductManagement.css'; // 경로 확인!
import ConfirmationModal from '../common/ConfirmationModal.jsx';
// 1. 상품 폼 모달 import
import AdminProductFormModal from './AdminProductFormModal.jsx';

const initialProducts = [
    { id: 101, img: '/path/to/cabbage.jpg', name: '배추도사 올가을 알배추', category: '채소', farmer: '이현욱 농부', price: 29000, stock: 50, status: '판매중', modified: '2025-10-18' },
    { id: 102, img: '/path/to/sweetpotato.jpg', name: '나혼희도 울고갈 호박고구마', category: '채소', farmer: '김농부', price: 12898, stock: 100, status: '판매중', modified: '2025-10-17' },
    { id: 103, img: '/path/to/garlic.jpg', name: '유기농 마늘쫑', category: '채소', farmer: '박농부', price: 5900, stock: 0, status: '품절', modified: '2025-10-19' },
    { id: 104, img: '/path/to/apple.jpg', name: 'GAP 인증 사과 3kg', category: '과일', farmer: '정농부', price: 31000, stock: 200, status: '판매중', modified: '2025-10-15' },
    { id: 105, img: '/path/to/blueberry.jpg', name: '무농약 블루베리 500g', category: '과일', farmer: '이농부', price: 25000, stock: 30, status: '숨김', modified: '2025-10-16' },
    { id: 106, img: '/path/to/rice.jpg', name: '유기농 현미 5kg', category: '곡물', farmer: '김농부', price: 45000, stock: 80, status: '판매중', modified: '2025-10-20' },
];

const AdminProductManagement = () => {
    const [products, setProducts] = useState(initialProducts);
    // 확인 모달 상태
    const [showConfirmModal, setShowConfirmModal] = useState(false); // 이름 변경
    const [modalType, setModalType] = useState('');
    const [selectedProduct, setSelectedProduct] = useState(null);
    // 필터 상태
    const [activeCategoryTab, setActiveCategoryTab] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    // 2. 폼 모달 상태 추가
    const [showFormModal, setShowFormModal] = useState(false);
    const [productToEdit, setProductToEdit] = useState(null); // 수정할 상품 데이터

    // 새 상품 등록 버튼 클릭 -> 빈 폼 모달 열기
    const handleNewProduct = () => {
        setProductToEdit(null); // 수정 데이터 없음 (등록 모드)
        setShowFormModal(true);
    };

    // 수정 버튼 클릭 -> 확인 모달 열기
    const handleEditClick = (product) => {
        setSelectedProduct(product);
        setModalType('editConfirm');
        setShowConfirmModal(true); // 확인 모달 열기
    };

    // 삭제 버튼 클릭 -> 확인 모달 열기
    const handleDeleteClick = (product) => {
        setSelectedProduct(product);
        setModalType('deleteConfirm');
        setShowConfirmModal(true); // 확인 모달 열기
    };

    // 확인 모달 '확인' 버튼 클릭
    const handleModalConfirm = () => {
        if (modalType === 'editConfirm') {
            // 상세 수정 폼 모달 열기
            setProductToEdit(selectedProduct); // 수정할 데이터 설정
            setShowFormModal(true);
        } else if (modalType === 'deleteConfirm') {
            // 실제 삭제 로직 (하드코딩)
            setProducts(products.filter(p => p.id !== selectedProduct.id));
            alert(`상품 ID ${selectedProduct.id} (${selectedProduct.name})이(가) 삭제되었습니다.`);
        }
        handleModalCancel(); // 확인 모달 닫기
    };

    // 확인 모달 '닫기' 버튼 클릭
    const handleModalCancel = () => {
        setShowConfirmModal(false);
        setSelectedProduct(null);
        setModalType('');
    };

    // 3. 폼 모달 '저장' 버튼 클릭 핸들러 (상품 추가/수정)
    const handleSaveProduct = (formData) => {
        if (productToEdit) { // 수정 모드
            setProducts(products.map(p => p.id === productToEdit.id ? { ...formData, id: productToEdit.id } : p));
            alert("상품 정보가 수정되었습니다.");
        } else { // 등록 모드
            const newProduct = { ...formData, id: Date.now() }; // 임시 ID
            setProducts([newProduct, ...products]);
            alert("새 상품이 등록되었습니다.");
        }
        setProductToEdit(null); // 수정 데이터 초기화
    };


    const filteredProducts = products.filter(product => {
        const categoryMatch = activeCategoryTab === 'all' || product.category === activeCategoryTab;
        const statusMatch = statusFilter === '' || product.status === statusFilter;
        const searchMatch = searchTerm === '' ||
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.farmer.toLowerCase().includes(searchTerm.toLowerCase());
        return categoryMatch && statusMatch && searchMatch;
    });

    const toggleCategoryChip = (category) => {
        setActiveCategoryTab(activeCategoryTab === category ? 'all' : category);
    };

    return (
        <div className="admin-member-list-container"> {/* 회원 목록 스타일 사용 */}
            <div className="admin-product-header">
                <h2 className="admin-member-title">상품 관리</h2>
                <button className="admin-product-add-button" onClick={handleNewProduct}>+ 새 상품 등록</button>
            </div>

            <div className="search-box-wide">
                <input
                    type="text"
                    placeholder="상품명, 농부 이름 검색"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="chip-group-container new-chip-layout">
                <div className="chip-group">
                    {['all', '채소', '과일', '곡물'].map((category) => (
                        <div
                            key={category}
                            className={`chip ${activeCategoryTab === category ? "selected" : ""}`}
                            onClick={() => toggleCategoryChip(category)}
                        >
                            {category === 'all' ? '전체' : category}
                        </div>
                    ))}
                </div>
                <div className="divider" />
                <select
                    className="admin-product-filter-select" // CSS 클래스명 확인!
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="">판매 상태 (전체)</option>
                    <option value="판매중">판매중</option>
                    <option value="품절">품절</option>
                    <option value="숨김">숨김</option>
                </select>
                {/* 검색 버튼은 현재 사용 안 함 */}
            </div>

            <div className="admin-product-table-wrapper"> {/* CSS 클래스명 확인! */}
                <table className="member-table"> {/* 회원 목록 스타일 사용 */}
                    <thead>
                    <tr>
                        <th>이미지</th>
                        <th>상품명</th>
                        <th>카테고리</th>
                        <th>농부</th>
                        <th>가격</th>
                        <th>재고</th>
                        <th>상태</th>
                        <th>수정일</th>
                        <th>관리</th>
                    </tr>
                    </thead>
                    <tbody>
                    {filteredProducts.map(product => (
                        <tr key={product.id}>
                            <td>
                                <img src={product.img} alt={product.name} className="admin-product-thumbnail" /> {/* CSS 클래스명 확인! */}
                            </td>
                            <td>{product.name}</td>
                            <td>{product.category}</td>
                            <td>{product.farmer}</td>
                            <td>{product.price.toLocaleString()} 원</td>
                            <td>{product.stock}</td>
                            <td>
                                <span className={`admin-product-status status-${product.status === '판매중' ? 'active' : product.status === '품절' ? 'soldout' : 'hidden'}`}> {/* CSS 클래스명 확인! */}
                                    {product.status}
                                </span>
                            </td>
                            <td>{product.modified}</td>
                            <td>
                                <button className="table-btn" onClick={() => handleEditClick(product)}>수정</button> {/* 회원 목록 스타일 사용 */}
                                <button className="table-btn delete" onClick={() => handleDeleteClick(product)}>삭제</button> {/* 회원 목록 스타일 사용 */}
                            </td>
                        </tr>
                    ))}
                    {filteredProducts.length === 0 && (
                        <tr>
                            <td colSpan="9" className="no-data"> {/* 회원 목록 스타일 사용 */}
                                해당 조건에 맞는 상품이 없습니다.
                            </td>
                        </tr>
                    )}
                    </tbody>
                </table>
            </div>

            <div className="admin-product-pagination"> {/* CSS 클래스명 확인! */}
                <button>&lt;</button>
                <button className="active">1</button>
                <button>&gt;</button>
            </div>

            {/* Confirmation Modal */}
            <ConfirmationModal
                show={showConfirmModal} // 상태 변수 이름 반영
                title={modalType === 'editConfirm' ? '상품 정보 수정' : '상품 삭제 확인'}
                message={
                    modalType === 'editConfirm'
                        ? `선택한 상품(${selectedProduct?.name})의 정보를 수정하시겠습니까?`
                        : `선택한 상품(${selectedProduct?.name})을 정말 삭제하시겠습니까?`
                }
                onConfirm={handleModalConfirm}
                onCancel={handleModalCancel}
                confirmText={modalType === 'editConfirm' ? '확인' : '삭제'}
                cancelText="닫기"
                confirmColor={modalType === 'editConfirm' ? '#2b8a3e' : '#dc3545'}
            />

            {/* 4. 상품 등록/수정 폼 모달 렌더링 */}
            <AdminProductFormModal
                show={showFormModal}
                onClose={() => {setShowFormModal(false); setProductToEdit(null);}}
                productData={productToEdit}
                onSave={handleSaveProduct}
            />
        </div>
    );
};

export default AdminProductManagement;