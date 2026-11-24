import { classNames } from 'shared/lib/classNames/classNames'
import cls from './Sidebar.module.scss'
import { useState } from 'react';
import { ThemeSwitcher } from 'widgets/ThemeSwitcher';
import { LangSwitcher } from 'widgets/LangSwitcher';
import { t } from 'i18next';

interface SidebarProps {
    className?: string;
}

export const Sidebar = ({className}: SidebarProps)=>{
    const [collapsed, setCollapsed] = useState(false)

    const onToggle = () =>{
        setCollapsed(prev=>!prev)
    }

    return (
        <div
            data-testid={'sidebar'}
            className={classNames(cls.Sidebar, {[cls.collapsed]: collapsed}, [className])}
        >
            <button data-testid={'sidebar-toggle'} onClick={onToggle}>{t('toggle')}</button>
            <div className={cls.swithers}>
                <ThemeSwitcher />
                <LangSwitcher />
            </div>
        </div>
    )
}