<?php
/**
 * secrets.php
 * -----------
 * Arquivo de segredos centralizado.
 * Fica FORA do public_html por segurança.
 * Carregado por _bootstrap.php
 */

return [
    'furiapay_public_key' => getenv('FURIAPAY_PUBLIC_KEY') ?: 'sk_live_kDx5GWyVher3D7zbGmCkB6t5QqImtcxo',
    'furiapay_secret_key' => getenv('FURIAPAY_SECRET_KEY') ?: 'furiapay_live_OywJdUu87hUPhvMhKILhjXsz9SoYc0qF',
];
