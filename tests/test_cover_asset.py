"""Regression checks for the delivered GLB, not just the browser override.
Run after tools/build_cover.py: python -m unittest discover -s tests -v
"""
import json, struct, unittest, hashlib
from pathlib import Path
import numpy as np

ROOT=Path(__file__).resolve().parents[1]

class CoverAssetTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.raw=(ROOT/'model/tank-cover-smooth.glb').read_bytes()
        magic,version,length=struct.unpack_from('<4sII',cls.raw)
        assert magic==b'glTF' and version==2 and length==len(cls.raw)
        n,kind=struct.unpack_from('<I4s',cls.raw,12)
        assert kind==b'JSON'
        cls.g=json.loads(cls.raw[20:20+n])
        binary_length,kind=struct.unpack_from('<I4s',cls.raw,20+n)
        assert kind==b'BIN\0'
        cls.binary=cls.raw[28+n:28+n+binary_length]

    def array(self,i):
        a=self.g['accessors'][i];v=self.g['bufferViews'][a['bufferView']]
        width={'VEC3':3,'VEC2':2,'SCALAR':1}[a['type']]
        dtype={5126:'<f4',5125:'<u4'}[a['componentType']]
        offset=v.get('byteOffset',0)+a.get('byteOffset',0)
        return np.frombuffer(self.binary,dtype=dtype,count=a['count']*width,offset=offset).reshape(-1,width)

    def test_one_consistent_exterior(self):
        m=self.g['materials'][0]
        self.assertEqual(m['name'],'Uniform smooth carbon exterior')
        self.assertNotIn('metallicRoughnessTexture',m['pbrMetallicRoughness'])
        self.assertEqual(m['pbrMetallicRoughness']['roughnessFactor'],.48)
        self.assertNotIn('normalTexture',m)
        self.assertEqual(m['extensions']['KHR_materials_clearcoat']['clearcoatFactor'],.30)

    def test_no_marked_photo_in_export(self):
        for image,source in zip(self.g['images'],['cover-carbon-logo.jpg','cf-normal.jpg']):
            view=self.g['bufferViews'][image['bufferView']]
            data=self.binary[view['byteOffset']:view['byteOffset']+view['byteLength']]
            self.assertEqual(data,(ROOT/'img'/source).read_bytes())
        self.assertEqual(len(self.g['images']),2)

    def test_logo_is_present_without_repeating(self):
        from PIL import Image
        im=np.asarray(Image.open(ROOT/'img/cover-carbon-logo.jpg').convert('RGB'))
        with Image.open(ROOT/'img/tank-top.jpg') as ref:rw,rh=ref.size
        h,w=im.shape[:2]
        x0=round(286/rw*w)-3;y0=round(980/rh*h)-3
        x1=round((286+343)/rw*w)+3;y1=round((980+44)/rh*h)+3
        bright=im.min(axis=2)>180
        self.assertGreater(int(bright[y0:y1,x0:x1].sum()),500)
        bright[y0:y1,x0:x1]=False
        self.assertEqual(int(bright.sum()),0)
        tex=self.g['materials'][0]['pbrMetallicRoughness']['baseColorTexture']
        self.assertNotIn('extensions',tex)  # no tiling transform repeating the logo

    def test_smooth_unit_normals_and_finite_vertices(self):
        attrs=self.g['meshes'][0]['primitives'][0]['attributes']
        p=self.array(attrs['POSITION']);n=self.array(attrs['NORMAL'])
        self.assertTrue(np.isfinite(p).all())
        self.assertTrue(np.isfinite(n).all())
        self.assertTrue(np.allclose(np.linalg.norm(n,axis=1),1,atol=1e-5))

    def test_manifold_consistent_triangles(self):
        p=self.g['meshes'][0]['primitives']
        tris=np.concatenate([self.array(x['indices']).reshape(-1,3) for x in p])
        edges=np.concatenate([tris[:,[0,1]],tris[:,[1,2]],tris[:,[2,0]]])
        _,inverse,counts=np.unique(np.sort(edges,axis=1),axis=0,return_inverse=True,return_counts=True)
        self.assertTrue((counts==2).all())
        self.assertTrue((np.bincount(inverse,weights=np.where(edges[:,0]<edges[:,1],1,-1))==0).all())

    def test_original_shape_is_preserved(self):
        # Fingerprints taken from the first delivered model (897def4).
        expected={
            'POSITION':'0f0682607afb9aac5f272b45d97fe3a6bebccd1f535d3c61553edddfc895aabb',
            'NORMAL':'429dd6a7dd8e9b41d21f21a683dfe721ab97e6a25adbb24bf6f58f875f572a94',
            'TEXCOORD_0':'1c8732d0d17e6c50f5a800e7757c1df04533893fd34980ca4aab6456a74de2c1',
            'indices_0':'6898b01cdfd7305eb16da07edb8a99519627acb6c470c3b00594fe956ec273e9',
            'indices_1':'88687656c2ccf821e83b479970cf05f8db5ce87a7aff9d7e66543b12ac54c681',
            'indices_2':'c5c1c24ef5db30110f9359a6e50cea1a65d75ef88dada99090b48f0087310eab',
            'indices_3':'67cc42e9ac271ea600ab89b66c7259cfda38506d20e9ea9593b5f1dae38bc0cb'}
        primitives=self.g['meshes'][0]['primitives']
        attrs=list(primitives[0]['attributes'].items())
        attrs += [('indices_'+str(i),p['indices']) for i,p in enumerate(primitives)]
        for name,index in attrs:
            self.assertEqual(hashlib.sha256(self.array(index).tobytes()).hexdigest(),expected[name],name)

    def test_legacy_link_and_scale_warning(self):
        self.assertEqual(self.raw,(ROOT/'model/tank-cover-photo.glb').read_bytes())
        self.assertIn('UNMEASURED',self.g['extras']['scale'])
        self.assertIn('manufacturing',self.g['extras']['notFor'])

    def test_obj_has_smooth_normals(self):
        lines=(ROOT/'model/tank-cover-photo.obj').read_text().splitlines()
        self.assertIn('s 1',lines)
        self.assertEqual(sum(x.startswith('v ') for x in lines),sum(x.startswith('vn ') for x in lines))
        self.assertTrue(all('//' in x for x in lines if x.startswith('f ')))

if __name__=='__main__':unittest.main()
