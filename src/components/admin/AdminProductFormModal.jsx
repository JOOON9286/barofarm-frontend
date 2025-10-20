import React, { useState, useEffect } from 'react';
import '../../styles/components/admin/AdminProductFormModal.css';

const AdminProductFormModal = ({ show, onClose, productData, onSave }) => {
    const [formData, setFormData] = useState({});

    useEffect(() => {
        if (productData) {
            setFormData(productData);
        } else {
            setFormData({
                name: '', category: '', farmer: '', price: '', stock: '', status: '판매중', img: '', modified: new Date().toISOString().split('T')[0]
            });
        }
    }, [productData, show]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = () => {
        if (!formData.name || !formData.category || !formData.farmer || !formData.price || !formData.stock) {
            alert("필수 항목을 모두 입력해주세요.");
            return;
        }
        onSave(formData);
        onClose();
    };

    if (!show) {
        return null;
    }

    return (
        <div className="admin-product-form-modal-backdrop">
            <div className="admin-product-form-modal-content">
                <h3>{productData ? '상품 정보 수정' : '새 상품 등록'}</h3>
                <form className="admin-product-form">
                    <div className="form-group">
                        <label>상품명</label>
                        <input type="text" name="name" value={formData.name || ''} onChange={handleChange} required />
                    </div>
                    <div className="form-group inline">
                        <div className="form-group">
                            <label>카테고리</label>
                            <select name="category" value={formData.category || ''} onChange={handleChange} required>
                                <option value="" disabled>선택</option>
                                <option value="채소">채소</option>
                                <option value="과일">과일</option>
                                <option value="곡물">곡물</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>농부</label>
                            <select name="farmer" value={formData.farmer || ''} onChange={handleChange} required>
                                <option value="" disabled>선택</option>
                                <option value="김농부">김농부</option>
                                <option value="이농부">이농부</option>
                                <option value="박농부">박농부</option>
                                <option value="최농부">최농부</option>
                                <option value="정농부">정농부</option>
                                <option value="이현욱 농부">이현욱 농부</option> {/* 예시 데이터에 있는 농부 추가 */}
                            </select>
                        </div>
                    </div>
                    <div className="form-group inline">
                        <div className="form-group">
                            <label>가격 (원)</label>
                            <input type="number" name="price" value={formData.price || ''} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>재고</label>
                            <input type="number" name="stock" value={formData.stock || ''} onChange={handleChange} required />
                        </div>
                    </div>
                    <div className="form-group">
                        <label>판매 상태</label>
                        <select name="status" value={formData.status || '판매중'} onChange={handleChange}>
                            <option value="판매중">판매중</option>
                            <option value="품절">품절</option>
                            <option value="숨김">숨김</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>상품 이미지 URL (임시)</label>
                        <input type="text" name="img" value={formData.img || ''} onChange={handleChange} placeholder="/path/to/image.jpg" />
                    </div>
                </form>
                <div className="modal-actions">
                    <button className="cancel-button" onClick={onClose}>닫기</button>
                    <button className="save-button" onClick={handleSave}>저장</button>
                </div>
            </div>
        </div>
    );
};

export default AdminProductFormModal;